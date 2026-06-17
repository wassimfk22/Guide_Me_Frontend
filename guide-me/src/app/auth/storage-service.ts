// src/app/auth/storage.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  
  // Sauvegarder le token
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }
  
  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem('token');
  }
  
  // Sauvegarder les infos utilisateur
  saveUser(userId: number, username: string, role: string): void {
    localStorage.setItem('userId', userId.toString());
    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
  }
  
  // Récupérer le rôle
  getRole(): string | null {
    return localStorage.getItem('role');
  }
  
  // Récupérer le username
  getUsername(): string | null {
    return localStorage.getItem('username');
  }
  
  // Tout supprimer (logout)
  clearAll(): void {
    localStorage.clear();
  }
}