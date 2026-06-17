// src/app/auth/register/register.component.ts
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth-service';
import { GuideService } from '../guide-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [FormsModule, CommonModule, RouterLink],
  standalone: true
})
export class RegisterComponent implements OnInit {
  
  // Choix du rôle
  selectedRole: string | null = null;
  isRegisterModalOpen: boolean = false;
  
  // Champs communs
  username: string = '';
  age: number | null = null;
  email: string = '';
  password: string = '';
  telephone: string = '';
  
  // Champs spécifiques Touriste
  paysOrigineId: number | null = null;
  
  // Champs spécifiques Guide
  description: string = '';
  langues: string = '';
  villeId: number | null = null;
  prixDemiJournee: number | null = null;
  prixJournee: number | null = null;
  
  // Listes
  paysList: any[] = [];
  
  errorMessage: string = '';
  loading: boolean = false;
  
  constructor(
    private authService: AuthService,
    private guideService: GuideService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    // Charger les pays
    this.guideService.getAllPays().subscribe({
      next: (pays) => {
        this.paysList = pays;
      },
      error: (error) => {
        console.error('Erreur chargement pays', error);
      }
    });
  }
  
  // Choisir le rôle et ouvrir la modal
  selectRole(role: string): void {
    this.selectedRole = role;
    this.openRegisterModal();
  }

  openRegisterModal(): void {
    this.isRegisterModalOpen = true;
    this.errorMessage = '';
    document.body.style.overflow = 'hidden';
  }

  closeRegisterModal(): void {
    this.isRegisterModalOpen = false;
    this.selectedRole = null;
    this.loading = false;
    this.errorMessage = '';
    document.body.style.overflow = '';
  }
  
  // Soumettre le formulaire
  onRegister(): void {
    // Validation commune
    if (!this.username || !this.age || !this.email || 
        !this.password || !this.telephone) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }
    
    if (this.age < 18) {
      this.errorMessage = 'Vous devez avoir au moins 18 ans';
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    
    if (this.selectedRole === 'TOURIST') {
      this.registerTourist();
    } else if (this.selectedRole === 'GUIDE') {
      this.registerGuide();
    }
  }
  
  private registerTourist(): void {
    if (!this.paysOrigineId) {
      this.errorMessage = 'Veuillez sélectionner votre pays d\'origine';
      this.loading = false;
      return;
    }
    
    const data = {
      username: this.username,
      age: this.age,
      email: this.email,
      password: this.password,
      telephone: this.telephone,
      paysOrigineId: this.paysOrigineId
    };
    
    this.authService.registerTourist(data).subscribe({
      next: (response) => {
        alert('Inscription réussie ! Bienvenue ' + response.username);
        this.router.navigate(['/tourist/home']);
      },
      error: (error) => {
        this.errorMessage = error.error || 'Erreur lors de l\'inscription';
        this.loading = false;
      }
    });
  }
  
  private registerGuide(): void {
    if (!this.description || !this.langues || !this.villeId || 
        !this.prixDemiJournee || !this.prixJournee) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      this.loading = false;
      return;
    }
    
    const data = {
      username: this.username,
      age: this.age,
      email: this.email,
      password: this.password,
      telephone: this.telephone,
      description: this.description,
      langues: this.langues,
      villeId: this.villeId,
      prixDemiJournee: this.prixDemiJournee,
      prixJournee: this.prixJournee
    };
    
    this.authService.registerGuide(data).subscribe({
      next: (response) => {
        alert('Inscription réussie ! Bienvenue ' + response.username);
        this.router.navigate(['/guide/dashboard']);
      },
      error: (error) => {
        this.errorMessage = error.error || 'Erreur lors de l\'inscription';
        this.loading = false;
      }
    });
  }
}