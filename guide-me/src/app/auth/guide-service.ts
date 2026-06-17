// src/app/tourist/guide.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GuideService {
  
  private API_URL = 'http://localhost:8080/api';
  
  constructor(private http: HttpClient) {}
  
  // Récupérer tous les pays
  getAllPays(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/pays`);
  }
  
  // Récupérer guides par pays
  getGuidesByPays(paysId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/guides/touriste/pays/${paysId}`);
  }
  
  // Rechercher guides par ville
  searchGuidesByVille(paysId: number, villeNom: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.API_URL}/guides/touriste/pays/${paysId}/ville?nom=${villeNom}`
    );
  }
  
  // Récupérer le profil public d'un guide
  getGuideProfile(guideId: number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/guides/touriste/${guideId}`);
  }
  
  // Récupérer le calendrier d'un guide
  getGuideCalendar(guideId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/disponibilites/${guideId}/calendar`);
  }
  
  // Récupérer les avis d'un guide
  getGuideAvis(guideId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/guides/touriste/avis/${guideId}`);
  }
}