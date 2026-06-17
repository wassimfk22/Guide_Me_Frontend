// src/app/auth/modal-component/modal-component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-modal',
  template: `
    <div class="modal-overlay" *ngIf="isVisible" (click)="onCancel()">
      <div class="modal-box" (click)="$event.stopPropagation()">
        
        <div class="modal-icon" [ngClass]="type">
          <span *ngIf="type === 'success'">✅</span>
          <span *ngIf="type === 'error'">❌</span>
          <span *ngIf="type === 'warning'">⚠️</span>
          <span *ngIf="type === 'info'">ℹ️</span>
          <span *ngIf="type === 'question'">❓</span>
        </div>
        
        <h2 class="modal-title">{{ title }}</h2>
        <p class="modal-message">{{ message }}</p>
        
        <div class="modal-actions">
          <button 
            *ngIf="showCancel"
            class="btn-modal btn-cancel"
            (click)="onCancel()"
            [disabled]="loading"
          >
            {{ cancelText }}
          </button>
          
          <button 
            class="btn-modal btn-confirm"
            [ngClass]="type"
            (click)="onConfirm()"
            [disabled]="loading"
          >
            <span *ngIf="!loading">{{ confirmText }}</span>
            <span *ngIf="loading">⏳ Chargement...</span>
          </button>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [NgIf, NgClass],
  styleUrls: ['./modal-component.css']
})
export class ModalComponent {
  @Input() isVisible: boolean = false;
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() type: 'success' | 'error' | 'warning' | 'info' | 'question' = 'info';
  @Input() confirmText: string = 'OK';
  @Input() cancelText: string = 'Annuler';
  @Input() showCancel: boolean = false;
  @Input() loading: boolean = false;
  
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();
  
  onConfirm(): void {
    if (!this.loading) {
      this.confirmed.emit();
    }
  }
  
  onCancel(): void {
    if (!this.loading) {
      this.cancelled.emit();
    }
  }
}