// src/app/guide/services/guide-dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StorageService } from './storage-service';

@Injectable({
  providedIn: 'root'
})
export class GuideDashboardService {
  
  private API_URL = 'http://localhost:8080/api';
  
  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {}
  
  private getHeaders(): HttpHeaders {
    const token = this.storage.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }
  
  // ==================== PROFIL ====================
  
  getMonProfil(): Observable<any> {
    return this.http.get<any>(
      `${this.API_URL}/guides/me`,
      { headers: this.getHeaders() }
    );
  }
  
  // modifierMonProfil(data: any): Observable<any> {
  //   return this.http.put<any>(
  //     `${this.API_URL}/guides/me`,
  //     data,
  //     { headers: this.getHeaders() }
  //   );
  // }
  
  getMesAvis(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/guides/me/avis`,
      { headers: this.getHeaders() }
    );
  }
  
  // ==================== DISPONIBILITÉS ====================
  
  getMesDisponibilites(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/disponibilites/me`,
      { headers: this.getHeaders() }
    );
  }
  
  getMesDisponibilitesLibres(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/disponibilites/me/libres`,
      { headers: this.getHeaders() }
    );
  }
  
  creerDisponibilite(date: string): Observable<string> {
    return this.http.post(
      `${this.API_URL}/disponibilites`,
      { date },
      {
        headers: this.getHeaders(),
        responseType: 'text'   // 👈 IMPORTANT
      }
    );
  }
  
  supprimerDisponibilite(id: number): Observable<any> {
    return this.http.delete<any>(
      `${this.API_URL}/disponibilites/${id}`,
      { headers: this.getHeaders() }
    );
  }
  
  supprimerPlusieursDisponibilites(ids: number[]): Observable<string> {
    return this.http.delete(
      `${this.API_URL}/disponibilites/multi-dispo`,
      { 
        headers: this.getHeaders(),
        body: { ids: ids },
        responseType: 'text'   // 👈 IMPORTANT
      }
    );
  }
  
  // ==================== RÉSERVATIONS ====================
  
  getMesDemandesEnAttente(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/reservations/guide/demandes`,
      { headers: this.getHeaders() }
    );
  }
  
  getMesReservationsConfirmees(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/reservations/guide/confirmees`,
      { headers: this.getHeaders() }
    );
  }
  
  getMonHistorique(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/reservations/guide/historique`,
      { headers: this.getHeaders() }
    );
  }

  accepterReservation(reservationId: number): Observable<string> {
    return this.http.put(
      `${this.API_URL}/reservations/guide/accepter/${reservationId}`,
      {},
      {
        headers: this.getHeaders(),
        responseType: 'text'
      }
    );
  }

  refuserReservation(reservationId: number): Observable<string> {
    return this.http.put(
      `${this.API_URL}/reservations/guide/refuser/${reservationId}`,
      {},
      {
        headers: this.getHeaders(),
        responseType: 'text'
      }
    );
  }

  modifierMonProfil(data: {
  description: string;
  langues: string;
  prixDemiJournee: number;
  prixJournee: number;
}): Observable<string> {
  return this.http.put(
    `${this.API_URL}/guides/me`,
    data,
    { headers: this.getHeaders(),
      responseType: 'text'
    }
  );
}



}