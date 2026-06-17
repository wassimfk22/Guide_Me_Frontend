// src/app/auth/login/login.component.ts
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [FormsModule, CommonModule, RouterLink],
  standalone: true
})
export class LoginComponent {
  
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  
  onLogin(): void {
    // Validation simple
    if (!this.username || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }
    
    this.loading = true;
    this.errorMessage = '';
    
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Login réussi !', response);
        
        // Rediriger selon le rôle
        if (response.role === 'TOURIST') {
          this.router.navigate(['/tourist/home']);
        } else if (response.role === 'GUIDER') {
          this.router.navigate(['/guide/dashboard']);
        }
      },
      error: (error) => {
        console.error('Erreur login', error);
        this.errorMessage = 'Username ou mot de passe incorrect';
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}