// src/app/tourist/avis.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AvisService {
  
  private API_URL = 'http://localhost:8080/api/avis';
  
  constructor(private http: HttpClient) {}
  
  createAvis(guideId: number, reservationId: number, note: number, commentaire: string): Observable<string> {
    return this.http.post(
      this.API_URL,
      { guideId, reservationId, note, commentaire },
      { responseType: 'text' }
    );
  }
}