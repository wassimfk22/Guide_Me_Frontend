// src/app/auth/reservation-service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StorageService } from './storage-service';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  
  private API_URL = 'http://localhost:8080/api/reservations';
  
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
  
  /**
   * CRÉER UNE RÉSERVATION
   * POST /api/reservations/tourist/reserver
   * Retourne ResponseEntity<String>
   */
  createReservation(guideId: number, dates: string[]): Observable<string> {
    return this.http.post(
      `${this.API_URL}/tourist/reserver`,
      {
        guideId: guideId,
        dates: dates
      },
      {
        headers: this.getHeaders(),
        responseType: 'text' // ⭐ IMPORTANT pour ResponseEntity<String>
      }
    );
  }
  
  /**
   * VOIR MES RÉSERVATIONS
   * GET /api/reservations/tourist/me
   */
  getMyReservations(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/tourist/me`,
      { headers: this.getHeaders() }
    );
  }
  
  /**
   * ANNULER UNE RÉSERVATION
   * DELETE /api/reservations/tourist/{id}
   * Retourne ResponseEntity<String>
   */
  cancelReservation(reservationId: number): Observable<string> {
    return this.http.delete(
      `${this.API_URL}/tourist/${reservationId}`,
      {
        headers: this.getHeaders(),
        responseType: 'text' // ⭐ IMPORTANT pour ResponseEntity<String>
      }
    );
  }
}