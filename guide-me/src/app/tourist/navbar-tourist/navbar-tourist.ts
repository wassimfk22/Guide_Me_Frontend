// src/app/tourist/navbar-tourist/navbar-tourist.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '../../auth/notificationn-service';
import { AuthService } from '../../auth/auth-service';
import { NgIf } from '@angular/common';
import { ModalComponent } from '../../auth/modal-component/modal-component';

@Component({
  selector: 'app-navbar-tourist',
  templateUrl: './navbar-tourist.html',
  imports: [NgIf, ModalComponent],
  styleUrls: ['./navbar-tourist.css']
})
export class NavbarTouristComponent implements OnInit {
  
  notificationCount: number = 0;
  
  modal = {
    isVisible: false,
    title: 'Déconnexion',
    message: 'Voulez-vous vraiment vous déconnecter ?',
    type: 'question' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'Déconnexion',
    cancelText: 'Annuler',
    showCancel: true,
    loading: false
  };
  
  constructor(
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadNotificationCount();
    
    // Rafraîchir toutes les 30 secondes
    setInterval(() => {
      this.loadNotificationCount();
    }, 30000);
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
  
  goToHome(): void {
    this.router.navigate(['/tourist/home']);
  }
  
  goToNotifications(): void {
    this.router.navigate(['/tourist/notifications']);
  }
  
  goToReservations(): void {
    this.router.navigate(['/tourist/my-reservations']);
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