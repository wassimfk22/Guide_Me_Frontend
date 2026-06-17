// src/app/tourist/guide-profile/guide-profile.component.ts
import { Component, NgModule, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GuideService } from '../../auth/guide-service';
import { ReservationService } from '../../auth/reservation-service';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ModalComponent } from '../../auth/modal-component/modal-component';
import { NavbarTouristComponent } from '../navbar-tourist/navbar-tourist';

@Component({
  selector: 'app-guide-profile',
  templateUrl: './guide-profile.html',
  imports: [[FormsModule], DatePipe, ModalComponent, NavbarTouristComponent, NgIf, NgFor],
  styleUrls: ['./guide-profile.css']
})
export class GuideProfileComponent implements OnInit {
  
  guideId: number = 0;
  paysId: number = 0;
  guide: any = null;
  calendar: any[] = [];
  avisList: any[] = [];
  loading: boolean = true;
  
  selectedDates: string[] = [];
  
  private paysMap: { [key: string]: number } = {
    'Maroc': 1,
    'Espagne': 2,
    'Portugal': 3
  };
  
  modal = {
    isVisible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'OK',
    cancelText: 'Annuler',
    showCancel: false,
    loading: false,
    action: '' as 'reserver' | 'alert',
    data: null as any
  };
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private guideService: GuideService,
    private reservationService: ReservationService
  ) {}
  
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.guideId = +params['id'];
      this.loadGuideData();
    });
  }
  
  // ==================== MODALES ====================
  
  showModal(
    title: string,
    message: string,
    type: 'success' | 'error' | 'warning' | 'info' | 'question',
    action: string = 'alert',
    confirmText: string = 'OK',
    showCancel: boolean = false,
    data: any = null
  ): void {
    this.modal = {
      isVisible: true,
      title,
      message,
      type,
      confirmText,
      cancelText: 'Annuler',
      showCancel,
      loading: false,
      action: action as any,
      data
    };
  }
  
  onModalConfirm(): void {
    if (this.modal.action === 'reserver') {
      this.executeReservation();
    } else {
      this.modal.isVisible = false;
    }
  }
  
  onModalCancel(): void {
    this.modal.isVisible = false;
    this.modal.loading = false;
  }
  
  // ==================== DONNÉES ====================
  
  loadGuideData(): void {
    this.loading = true;
    
    // Charger le profil
    this.guideService.getGuideProfile(this.guideId).subscribe({
      next: (guide) => {
        this.guide = guide;
        this.paysId = this.paysMap[guide.pays] || 1;
      },
      error: (error) => {
        console.error('❌ Erreur profil guide', error);
      }
    });
    
    // Charger le calendrier
    this.guideService.getGuideCalendar(this.guideId).subscribe({
      next: (calendar) => {
        this.calendar = calendar.filter(d => d.statut === 'LIBRE');
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur calendrier', error);
        this.loading = false;
      }
    });
    
    // Charger les avis
    this.guideService.getGuideAvis(this.guideId).subscribe({
      next: (avis) => {
        this.avisList = avis;
      },
      error: (error) => {
        console.error('❌ Erreur avis', error);
      }
    });
  }
  
  // ==================== SÉLECTION DATES ====================
  
  toggleDate(date: string): void {
    const index = this.selectedDates.indexOf(date);
    
    if (index > -1) {
      this.selectedDates.splice(index, 1);
    } else {
      this.selectedDates.push(date);
    }
  }
  
  isDateSelected(date: string): boolean {
    return this.selectedDates.includes(date);
  }
  
  // ==================== RÉSERVATION ====================
  
  goToReservation(): void {
    if (this.selectedDates.length === 0) {
      this.showModal(
        'Attention',
        'Veuillez sélectionner au moins une date',
        'warning'
      );
      return;
    }
    
    const sortedDates = [...this.selectedDates].sort();
    
    this.showModal(
      'Confirmer la réservation',
      `Vous allez réserver ${sortedDates.length} jour(s) avec ${this.guide.username}.\n\nDates : ${sortedDates.join(', ')}`,
      'question',
      'reserver',
      'Réserver',
      true
    );
  }
  
  executeReservation(): void {
    this.modal.loading = true;
    const sortedDates = [...this.selectedDates].sort();
    
    this.reservationService.createReservation(this.guideId, sortedDates).subscribe({
      next: (response: string) => {
        this.modal.isVisible = false;
        this.showModal(
          'Réservation envoyée !',
          response,
          'success'
        );
        this.selectedDates = [];
        this.loadGuideData();
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.showModal(
          'Erreur',
          error.error || 'Impossible de réserver',
          'error'
        );
      }
    });
  }
  
  // ==================== NAVIGATION ====================
  
  goBack(): void {
    this.router.navigate(['/tourist/guides', this.paysId]);
  }
}