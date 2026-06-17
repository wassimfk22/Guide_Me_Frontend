// src/app/tourist/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuideService } from '../../auth/guide-service';
import { NotificationService } from '../../auth/notificationn-service';
import { AuthService } from '../../auth/auth-service';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ModalComponent } from '../../auth/modal-component/modal-component';
import { NavbarTouristComponent } from '../navbar-tourist/navbar-tourist';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  imports: [[FormsModule], NgIf, NgFor, ModalComponent, NavbarTouristComponent],
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  
  paysList: any[] = [];
  loading: boolean = true;
  notificationCount: number = 0;
  
  modal = {
    isVisible: false,
    title: '',
    message: '',
    type: 'question' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'Déconnexion',
    cancelText: 'Annuler',
    showCancel: true,
    loading: false
  };
  
  constructor(
    private guideService: GuideService,
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadPays();
    this.loadNotificationCount();
  }
  
  loadPays(): void {
    this.guideService.getAllPays().subscribe({
      next: (pays) => {
        this.paysList = pays;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur chargement pays', error);
        this.loading = false;
      }
    });
  }
  
  loadNotificationCount(): void {
    this.notificationService.getCount().subscribe({
      next: (count) => {
        this.notificationCount = count;
      },
      error: (error) => {
        console.error('Erreur compteur', error);
      }
    });
  }
  
  getFlagUrl(paysNom: string): string {
    const flagCodes: { [key: string]: string } = {
      'Maroc': 'ma',
      'Espagne': 'es',
      'Portugal': 'pt'
    };
    const code = flagCodes[paysNom] || 'xx';
    return `https://flagcdn.com/w320/${code}.png`;
  }

  getCountryTagline(paysNom: string): string {
    const taglines: { [key: string]: string } = {
      'Maroc': "Visitez Morocco's guides",
      'Espagne': "Explore Spain's guides",
      'Portugal': "Discover Portugal's guides"
    };
    return taglines[paysNom] || "Découvrez nos guides";
  }

  goToGuides(paysId: number): void {
    this.router.navigate(['/tourist/guides', paysId]);
  }
  
  goToNotifications(): void {
    this.router.navigate(['/notifications']);
  }
  
  goToReservations(): void {
    this.router.navigate(['/tourist/reservations']);
  }
  
  logout(): void {
    this.modal.isVisible = true;
  }
  
  onModalConfirm(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
  
  onModalCancel(): void {
    this.modal.isVisible = false;
  }
}