// // src/app/tourist/mes-reservations/mes-reservations.component.ts
// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { ReservationService } from '../../auth/reservation-service';
// import { NgFor, NgIf, DatePipe, NgClass } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-mes-reservations',
//   templateUrl: './mes-reservations-component.html',
//   imports: [[FormsModule], NgIf, NgFor, DatePipe, NgClass],
//   styleUrls: ['./mes-reservations-component.css']
// })
// export class MesReservationsComponent implements OnInit {
  
//   reservationsList: any[] = [];
//   loading: boolean = true;
  
//   constructor(
//     private reservationService: ReservationService,
//     private router: Router
//   ) {}
  
//   ngOnInit(): void {
//     this.loadReservations();
//   }
  
//   loadReservations(): void {
//     this.loading = true;
    
//     this.reservationService.getMesReservations().subscribe({
//       next: (reservations) => {
//         this.reservationsList = reservations;
//         console.log('📋 Mes réservations:', reservations);
//         this.loading = false;
//       },
//       error: (error) => {
//         console.error('❌ Erreur chargement réservations', error);
//         this.loading = false;
//       }
//     });
//   }
  
//   // Annuler une réservation
//   annulerReservation(reservationId: number): void {
//     const confirmation = confirm(
//       '⚠️ Êtes-vous sûr de vouloir annuler cette réservation ?'
//     );
    
//     if (!confirmation) return;
    
//     this.reservationService.annulerReservation(reservationId).subscribe({
//       next: () => {
//         alert('✅ Réservation annulée avec succès');
//         this.loadReservations();
//       },
//       error: (error) => {
//         console.error('❌ Erreur annulation', error);
//         alert('❌ ' + (error.error || 'Impossible d\'annuler'));
//       }
//     });
//   }
  
//   // Vérifier si on peut annuler
//   canCancel(statut: string): boolean {
//     return statut === 'EN_ATTENTE';
//   }
  
//   // Badge couleur selon statut
//   getStatutClass(statut: string): string {
//     switch(statut) {
//       case 'EN_ATTENTE': return 'statut-attente';
//       case 'CONFIRMEE': return 'statut-confirmee';
//       case 'REFUSEE': return 'statut-refusee';
//       case 'ANNULEE': return 'statut-annulee';
//       default: return '';
//     }
//   }
  
//   // Libellé du statut
//   getStatutLabel(statut: string): string {
//     switch(statut) {
//       case 'EN_ATTENTE': return '⏳ En attente';
//       case 'CONFIRMEE': return '✅ Confirmée';
//       case 'REFUSEE': return '❌ Refusée';
//       case 'ANNULEE': return '🚫 Annulée';
//       default: return statut;
//     }
//   }
  
//   // Retour à l'accueil
//   goBack(): void {
//     this.router.navigate(['/tourist/home']);
//   }
// }