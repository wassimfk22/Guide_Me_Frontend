// src/app/auth/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { StorageService } from './storage-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private API_URL = 'http://localhost:8080/api/auth';
  
  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {}
  
  // LOGIN
  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/login`, { username, password })
      .pipe(
        tap(response => {
          // Sauvegarder token et infos user
          this.storage.saveToken(response.token);
          this.storage.saveUser(response.userId, response.username, response.role);
        })
      );
  }
  
  // LOGOUT
  logout(): void {
    this.storage.clearAll();
  }
  
  // Vérifier si connecté
  isAuthenticated(): boolean {
    return !!this.storage.getToken();
  }
  
  // Récupérer le rôle
  getRole(): string | null {
    return this.storage.getRole();
  }

  // Récupérer le username
  getUsername(): string | null {
    return this.storage.getUsername();
  }
  
  // REGISTER TOURISTE
  registerTourist(data: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/register/touriste`, data)
      .pipe(
        tap(response => {
          this.storage.saveToken(response.token);
          this.storage.saveUser(response.userId, response.username, response.role);
        })
      );
  }
  
  // REGISTER GUIDE
  registerGuide(data: any): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/register/guide`, data)
      .pipe(
        tap(response => {
          this.storage.saveToken(response.token);
          this.storage.saveUser(response.userId, response.username, response.role);
        })
      );
  }
}