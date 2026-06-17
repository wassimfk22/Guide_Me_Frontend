// notifications.component.ts
import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../auth/notificationn-service';
import { NavbarTouristComponent } from '../navbar-tourist/navbar-tourist';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.html',
  imports: [[FormsModule], CommonModule, NavbarTouristComponent],
  styleUrls: ['./notifications.css']
})
export class NotificationsComponent implements OnInit {
  
  notifications: any[] = [];
  loading: boolean = true;
  
  constructor(private notificationService: NotificationService) {}
  
  ngOnInit(): void {
    this.loadNotifications();
  }
  
  loadNotifications(): void {
    this.loading = true;
    this.notificationService.getMyNotifications().subscribe({
      next: (notifs) => {
        this.notifications = notifs;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
  
  deleteNotification(id: number): void {
    this.notificationService.deleteNotification(id).subscribe({
      next: () => this.loadNotifications(),
      error: (err) => console.error(err)
    });
  }
  
  deleteAll(): void {
    if (!confirm('Supprimer toutes les notifications ?')) return;
    
    this.notificationService.deleteAll().subscribe({
      next: () => this.loadNotifications(),
      error: (err) => console.error(err)
    });
  }
}