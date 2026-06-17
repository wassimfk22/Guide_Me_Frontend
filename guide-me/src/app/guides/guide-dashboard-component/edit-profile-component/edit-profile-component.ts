// src/app/guides/edit-profile/edit-profile.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuideDashboardService } from '../../../auth/guide-dashboard-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalComponent } from '../../../auth/modal-component/modal-component';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile-component.html',
  styleUrls: ['./edit-profile-component.css'],
  imports: [CommonModule, FormsModule, ModalComponent],
  standalone: true
})
export class EditProfileComponent implements OnInit {
  
  // Données du formulaire
  description: string = '';
  langues: string = '';
  prixDemiJournee: number | null = null;
  prixJournee: number | null = null;
  
  // Données originales pour détecter les changements
  originalData: any = {};
  
  loading: boolean = true;
  saving: boolean = false;
  errorMessage: string = '';
  
  // Modal
  modal = {
    isVisible: false,
    title: '',
    message: '',
    type: 'info' as 'success' | 'error' | 'warning' | 'info' | 'question',
    confirmText: 'OK',
    cancelText: 'Annuler',
    showCancel: false,
    loading: false,
    action: '' as 'save' | 'cancel' | 'alert',
    data: null as any
  };
  
  constructor(
    private dashboardService: GuideDashboardService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadProfile();
  }
  
  // ==================== CHARGEMENT PROFIL ====================
  
  loadProfile(): void {
    this.loading = true;
    
    this.dashboardService.getMonProfil().subscribe({
      next: (guide) => {
        // Remplir le formulaire
        this.description = guide.description;
        this.langues = guide.langues;
        this.prixDemiJournee = guide.prixDemiJournee;
        this.prixJournee = guide.prixJournee;
        
        // Sauvegarder les données originales
        this.originalData = {
          description: guide.description,
          langues: guide.langues,
          prixDemiJournee: guide.prixDemiJournee,
          prixJournee: guide.prixJournee
        };
        
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Erreur chargement profil', error);
        this.showModal(
          'Erreur',
          'Impossible de charger votre profil',
          'error'
        );
        this.loading = false;
      }
    });
  }
  
  // ==================== VALIDATION ====================
  
  hasChanges(): boolean {
    return (
      this.description !== this.originalData.description ||
      this.langues !== this.originalData.langues ||
      this.prixDemiJournee !== this.originalData.prixDemiJournee ||
      this.prixJournee !== this.originalData.prixJournee
    );
  }
  
  validateForm(): boolean {
    this.errorMessage = '';
    
    // Validation description
    if (!this.description || this.description.trim().length < 5) {
      this.errorMessage = 'La description doit contenir au moins 5 caractères';
      return false;
    }
    
    if (this.description.length > 90) {
      this.errorMessage = 'La description ne peut pas dépasser 90 caractères';
      return false;
    }
    
    // Validation langues
    if (!this.langues || this.langues.trim().length === 0) {
      this.errorMessage = 'Veuillez indiquer les langues parlées';
      return false;
    }
    
    // Validation prix
    if (this.prixDemiJournee === null || this.prixDemiJournee < 0) {
      this.errorMessage = 'Le prix demi-journée doit être positif';
      return false;
    }
    
    if (this.prixJournee === null || this.prixJournee < 0) {
      this.errorMessage = 'Le prix journée doit être positif';
      return false;
    }
    
    if (this.prixJournee < this.prixDemiJournee) {
      this.errorMessage = 'Le prix journée doit être supérieur ou égal au prix demi-journée';
      return false;
    }
    
    return true;
  }
  
  // ==================== SAUVEGARDE ====================
  
  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }
    
    if (!this.hasChanges()) {
      this.showModal(
        'Aucune modification',
        'Vous n\'avez apporté aucune modification',
        'info'
      );
      return;
    }
    
    this.showModal(
      'Confirmer les modifications ?',
      'Voulez-vous vraiment enregistrer ces modifications ?',
      'question',
      'save',
      'Enregistrer',
      true
    );
  }
  
  executeSave(): void {
    this.modal.loading = true;
    this.saving = true;
    
    const data = {
      description: this.description.trim(),
      langues: this.langues.trim(),
      prixDemiJournee: this.prixDemiJournee as number,
      prixJournee: this.prixJournee as number
    };
    
    this.dashboardService.modifierMonProfil(data).subscribe({
      next: (messageFromApi: string) => {
        // ✅ CORRECTION ICI : messageFromApi est le String renvoyé par l'API
        this.modal.isVisible = false;
        this.modal.loading = false;
        this.saving = false;
        
        // Afficher le message de l'API dans la modal
        this.showModal(
          'Profil mis à jour !',
          messageFromApi, // 👈 Message de l'API
          'success',
          'alert',
          'Retour au dashboard',
          false
        );
        
        // Mettre à jour les données originales
        this.originalData = { ...data };
      },
      error: (error) => {
        this.modal.isVisible = false;
        this.modal.loading = false;
        this.saving = false;
        
        // Gérer l'erreur (message de l'API ou message par défaut)
        const errorMessage = error.error || 'Impossible de mettre à jour le profil';
        
        this.showModal(
          'Erreur',
          errorMessage,
          'error'
        );
      }
    });
  }
  
  // ==================== ANNULATION ====================
  
  onCancel(): void {
    if (this.hasChanges()) {
      this.showModal(
        'Annuler les modifications ?',
        'Vos modifications non enregistrées seront perdues',
        'warning',
        'cancel',
        'Annuler quand même',
        true
      );
    } else {
      this.router.navigate(['/guide/dashboard']);
    }
  }
  
  executeCancel(): void {
    this.router.navigate(['/guide/dashboard']);
  }
  
  // ==================== MODALES ====================
  
  showModal(
    title: string,
    message: string,
    type: 'success' | 'error' | 'warning' | 'info' | 'question',
    action: string = 'alert',
    confirmText: string = 'OK',
    showCancel: boolean = false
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
      data: null
    };
  }
  
  onModalConfirm(): void {
    switch(this.modal.action) {
      case 'save':
        this.executeSave();
        break;
      case 'cancel':
        this.modal.isVisible = false;
        this.executeCancel();
        break;
      case 'alert':
        this.modal.isVisible = false;
        if (this.modal.type === 'success') {
          this.router.navigate(['/guide/dashboard']);
        }
        break;
      default:
        this.modal.isVisible = false;
    }
  }
  
  onModalCancel(): void {
    this.modal.isVisible = false;
    this.modal.loading = false;
  }
  
  // ==================== COMPTEUR DE CARACTÈRES ====================
  
  getDescriptionCount(): string {
    const length = this.description?.length || 0;
    return `${length} / 90`;
  }
  
  getDescriptionCountClass(): string {
    const length = this.description?.length || 0;
    if (length < 5) return 'count-error';
    if (length > 80) return 'count-warning';
    return 'count-ok';
  }
}