// src/app/tourist/notification.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  
  private API_URL = 'http://localhost:8080/api/notifications';
  
  constructor(private http: HttpClient) {}
  
  getMyNotifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/me`);
  }
  
  deleteNotification(id: number): Observable<string> {
    return this.http.delete(`${this.API_URL}/${id}`, { responseType: 'text' });
  }
  
  deleteAll(): Observable<string> {
    return this.http.delete(`${this.API_URL}/all`, { responseType: 'text' });
  }
  
  getCount(): Observable<number> {
    return this.http.get<number>(`${this.API_URL}/count`);
  }
}