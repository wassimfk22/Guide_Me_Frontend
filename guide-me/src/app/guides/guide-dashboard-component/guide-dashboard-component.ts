// src/app/guide/dashboard/guide-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuideDashboardService } from '../../auth/guide-dashboard-service';
import { AuthService } from '../../auth/auth-service';
import { NgFor, NgIf, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../auth/modal-component/modal-component';

@Component({
  selector: 'app-guide-dashboard',
  templateUrl: './guide-dashboard-component.html',
  imports: [[FormsModule], NgClass, NgIf, NgFor, DatePipe, ModalComponent],
  styleUrls: ['./guide-dashboard-component.css']
})
export class GuideDashboardComponent implements OnInit {
  
  activeTab: string = 'demandes';
  
  guide: any = null;
  demandes: any[] = [];
  confirmees: any[] = [];
  historique: any[] = [];
  disponibilites: any[] = [];
  nouvelleDate: string = '';
  selectedDates: number[] = [];
  avisList: any[] = [];
  loading: boolean = true;
  
  // MODALES
  modal = {
    isVisible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'OK',
    cancelText: 'Annuler',
    showCancel: false,
    loading: false,
    action: '' as 'accepter' | 'refuser' | 'supprimer' | 'logout' | 'addDate' | 'alert',
    data: null as any
  };
  
  constructor(
    private dashboardService: GuideDashboardService,
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadProfil();
    this.loadDemandes();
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
    switch(this.modal.action) {
      case 'accepter':
        this.executeAccepterReservation();
        break;
      case 'refuser':
        this.executeRefuserReservation();
        break;
      case 'supprimer':
        this.executeSupprimerDates();
        break;
      case 'logout':
        this.executeLogout();
        break;
      case 'addDate':
        this.executeAjouterDisponibilite();
        break;
      default:
        this.modal.isVisible = false;
    }
  }
  
  onModalCancel(): void {
    this.modal.isVisible = false;
    this.modal.loading = false;
  }
  
  // ==================== PROFIL ====================
  
  loadProfil(): void {
    this.dashboardService.getMonProfil().subscribe({
      next: (guide) => {
        this.guide = guide;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur profil', error);
        this.loading = false;
      }
    });
  }
  
  loadAvis(): void {
    this.dashboardService.getMesAvis().subscribe({
      next: (avis) => {
        this.avisList = avis;
      },
      error: (error) => {
        console.error('❌ Erreur avis', error);
      }
    });
  }
  
  // ==================== ONGLETS ====================
  
  changeTab(tab: string): void {
    this.activeTab = tab;
    
    switch(tab) {
      case 'demandes':
        this.loadDemandes();
        break;
      case 'confirmees':
        this.loadConfirmees();
        break;
      case 'historique':
        this.loadHistorique();
        break;
      case 'disponibilites':
        this.loadDisponibilites();
        break;
      case 'profil':
        this.loadAvis();
        break;
    }
  }
  
  // ==================== DEMANDES ====================
  
  loadDemandes(): void {
    this.loading = true;
    this.dashboardService.getMesDemandesEnAttente().subscribe({
      next: (demandes) => {
        this.demandes = demandes;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur demandes', error);
        this.loading = false;
      }
    });
  }
  
  accepterDemande(reservationId: number): void {
    this.showModal(
      'Accepter la réservation ?',
      'Cette action confirmera la réservation et bloquera vos disponibilités.',
      'question',
      'accepter',
      'Accepter',
      true,
      reservationId
    );
  }
  
  executeAccepterReservation(): void {
    this.modal.loading = true;
    
    this.dashboardService.accepterReservation(this.modal.data).subscribe({
      next: (response: string) => {
        this.modal.isVisible = false;
        this.showModal('Réservation acceptée !', response, 'success');
        this.loadDemandes();
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.showModal('Erreur', error.error || 'Impossible d\'accepter la réservation', 'error');
      }
    });
  }
  
  refuserDemande(reservationId: number): void {
    this.showModal(
      'Refuser la réservation ?',
      'Cette action est définitive.',
      'warning',
      'refuser',
      'Refuser',
      true,
      reservationId
    );
  }
  
  executeRefuserReservation(): void {
    this.modal.loading = true;
    
    this.dashboardService.refuserReservation(this.modal.data).subscribe({
      next: (response) => {
        this.modal.isVisible = false;
        this.showModal(
          'Réservation refusée',
          response,
          'success'
        );
        this.loadDemandes();
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.showModal(
          'Erreur',
          error.error || 'Impossible de refuser la réservation',
          'error'
        );
      }
    });
  }
  
  // ==================== CONFIRMÉES ====================
  
  loadConfirmees(): void {
    this.loading = true;
    this.dashboardService.getMesReservationsConfirmees().subscribe({
      next: (confirmees) => {
        this.confirmees = confirmees;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur confirmées', error);
        this.loading = false;
      }
    });
  }
  
  // ==================== HISTORIQUE ====================
  
  loadHistorique(): void {
    this.loading = true;
    this.dashboardService.getMonHistorique().subscribe({
      next: (historique) => {
        this.historique = historique;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur historique', error);
        this.loading = false;
      }
    });
  }
  
  // ==================== DISPONIBILITÉS ====================
  
  loadDisponibilites(): void {
    this.loading = true;
    this.dashboardService.getMesDisponibilites().subscribe({
      next: (disponibilites) => {
        this.disponibilites = disponibilites;
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur disponibilités', error);
        this.loading = false;
      }
    });
  }
  
  ajouterDisponibilite(): void {
    if (!this.nouvelleDate) {
      this.showModal(
        'Attention',
        'Veuillez sélectionner une date',
        'warning'
      );
      return;
    }
    
    this.executeAjouterDisponibilite();
  }
  
  executeAjouterDisponibilite(): void {
    this.dashboardService.creerDisponibilite(this.nouvelleDate).subscribe({
      next: (response: string) => {
        const message = response?.toLowerCase() || '';

        if (message.includes('existe déjà')) {
          // ⚠️ Backend renvoie 200 mais c’est une erreur
          this.showModal('Erreur', response, 'error');
        } else {
          // ✅ Succès normal
          this.showModal('Disponibilité ajoutée !', response, 'success');
          this.nouvelleDate = '';
          this.loadDisponibilites();
        }
      },
      error: (error) => {
        this.showModal(
          'Erreur',
          error.error || 'Erreur lors de l\'ajout',
          'error'
        );
      }
    });
  }

  
  toggleDateSelection(id: number): void {
    const index = this.selectedDates.indexOf(id);
    if (index > -1) {
      this.selectedDates.splice(index, 1);
    } else {
      this.selectedDates.push(id);
    }
  }
  
  isDateSelected(id: number): boolean {
    return this.selectedDates.includes(id);
  }
  
  supprimerSelection(): void {
    if (this.selectedDates.length === 0) {
      this.showModal(
        'Attention',
        'Aucune date sélectionnée',
        'warning'
      );
      return;
    }
    
    this.showModal(
      'Supprimer les disponibilités ?',
      `Vous allez supprimer ${this.selectedDates.length} disponibilité(s).`,
      'warning',
      'supprimer',
      'Supprimer',
      true
    );
  }
  
  executeSupprimerDates(): void {
    this.modal.loading = true;
    
    this.dashboardService.supprimerPlusieursDisponibilites(this.selectedDates).subscribe({
      next: (response) => {
        this.modal.isVisible = false;
        this.showModal(
          'Suppression réussie',
          response,
          'success'
        );
        this.selectedDates = [];
        this.loadDisponibilites();
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.showModal(
          'Erreur',
          error.error || 'Impossible de supprimer',
          'error'
        );
      }
    });
  }
  
  // ==================== STATUT ====================
  
  getStatutClass(statut: string): string {
    switch(statut) {
      case 'EN_ATTENTE': return 'statut-attente';
      case 'CONFIRMEE': return 'statut-confirmee';
      case 'REFUSEE': return 'statut-refusee';
      case 'ANNULEE': return 'statut-annulee';
      case 'LIBRE': return 'statut-libre';
      case 'RESERVE': return 'statut-reserve';
      default: return '';
    }
  }
  
  getStatutLabel(statut: string): string {
    switch(statut) {
      case 'EN_ATTENTE': return '⏳ En attente';
      case 'CONFIRMEE': return '✅ Confirmée';
      case 'REFUSEE': return '❌ Refusée';
      case 'ANNULEE': return '🚫 Annulée';
      case 'LIBRE': return '🟢 Libre';
      case 'RESERVE': return '🔴 Réservé';
      default: return statut;
    }
  }
  
  // ==================== LOGOUT ====================
  
  logout(): void {
    this.showModal(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      'question',
      'logout',
      'Déconnexion',
      true
    );
  }
  
  executeLogout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
  
  editProfile(): void {
    this.router.navigate(['/guide/edit-profile']);
  }
}