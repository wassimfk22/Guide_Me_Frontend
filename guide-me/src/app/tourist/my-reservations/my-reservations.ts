// src/app/tourist/mes-reservations/mes-reservations.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReservationService } from '../../auth/reservation-service';
import { NgFor, NgIf, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../auth/modal-component/modal-component';
import { NavbarTouristComponent } from '../navbar-tourist/navbar-tourist';

@Component({
  selector: 'app-mes-reservations',
  templateUrl: './my-reservations.html',
  imports: [[FormsModule], NgIf, NgFor, DatePipe, NgClass, ModalComponent, NavbarTouristComponent],
  styleUrls: ['./my-reservations.css']
})
export class MyReservationsComponent implements OnInit {
  
  reservationsList: any[] = [];
  loading: boolean = true;
  
  modal = {
    isVisible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'OK',
    cancelText: 'Annuler',
    showCancel: false,
    loading: false,
    action: '' as 'annuler' | 'alert',
    data: null as any
  };
  
  constructor(
    private reservationService: ReservationService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadReservations();
  }
  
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
    if (this.modal.action === 'annuler') {
      this.executeAnnulerReservation();
    } else {
      this.modal.isVisible = false;
    }
  }
  
  onModalCancel(): void {
    this.modal.isVisible = false;
    this.modal.loading = false;
  }
  
  loadReservations(): void {
    this.loading = true;
    
    this.reservationService.getMyReservations().subscribe({
      next: (reservations) => {
        this.reservationsList = reservations;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur chargement réservations', error);
        this.loading = false;
      }
    });
  }
  
  annulerReservation(reservationId: number): void {
    this.showModal(
      'Annuler la réservation ?',
      'Cette action est irréversible. Le guide sera notifié.',
      'warning',
      'annuler',
      'Annuler la réservation',
      true,
      reservationId
    );
  }
  
  executeAnnulerReservation(): void {
    this.modal.loading = true;
    
    this.reservationService.cancelReservation(this.modal.data).subscribe({
      next: () => {
        this.modal.isVisible = false;
        this.showModal(
          'Réservation annulée',
          'Votre réservation a été annulée avec succès',
          'success'
        );
        this.loadReservations();
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.showModal(
          'Erreur',
          error.error || 'Impossible d\'annuler la réservation',
          'error'
        );
      }
    });
  }
  
  canCancel(statut: string): boolean {
    return statut === 'EN_ATTENTE';
  }
  
  getStatutClass(statut: string): string {
    switch(statut) {
      case 'EN_ATTENTE': return 'statut-attente';
      case 'CONFIRMEE': return 'statut-confirmee';
      case 'REFUSEE': return 'statut-refusee';
      case 'ANNULEE': return 'statut-annulee';
      default: return '';
    }
  }
  
  getStatutLabel(statut: string): string {
    switch(statut) {
      case 'EN_ATTENTE': return '⏳ En attente';
      case 'CONFIRMEE': return '✅ Confirmée';
      case 'REFUSEE': return '❌ Refusée';
      case 'ANNULEE': return '🚫 Annulée';
      default: return statut;
    }
  }
  
  goBack(): void {
    this.router.navigate(['/tourist/home']);
  }
}