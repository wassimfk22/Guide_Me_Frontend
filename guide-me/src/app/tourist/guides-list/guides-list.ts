// src/app/tourist/guides-list/guides-list.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GuideService } from '../../auth/guide-service';
import { FormsModule } from '@angular/forms';
import { Guide } from '../models/guide';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-guides-list',
  templateUrl: './guides-list.html',
  imports: [[FormsModule], NgIf, NgFor],
  styleUrls: ['./guides-list.css']
})
export class GuidesListComponent implements OnInit {
  
  paysId: number = 0;
  paysNom: string = '';
  guidesList: Guide[] = [];
  filteredGuides: Guide[] = [];
  searchTerm: string = '';
  loading: boolean = true;
  
  // Map pour les noms des pays
  private paysMap: { [key: number]: string } = {
    1: 'Maroc',
    2: 'Espagne',
    3: 'Portugal'
  };
  
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private guideService: GuideService
  ) {}
  
  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.paysId = +params['paysId'];
      
      // ✅ FIX : Récupérer le nom du pays depuis la map
      this.paysNom = this.paysMap[this.paysId] || 'Pays inconnu';
      
      this.loadGuides();
    });
  }
  
  loadGuides(): void {
    this.loading = true;
    
    this.guideService.getGuidesByPays(this.paysId).subscribe({
      next: (guides) => {
        this.guidesList = guides;
        this.filteredGuides = guides;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur chargement guides', error);
        this.loading = false;
      }
    });
  }
  
  // Recherche par ville
  onSearch(): void {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      this.filteredGuides = this.guidesList;
      return;
    }
    
    this.loading = true;
    
    this.guideService.searchGuidesByVille(this.paysId, this.searchTerm).subscribe({
      next: (guides) => {
        this.filteredGuides = guides;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur recherche', error);
        this.loading = false;
      }
    });
  }
  
  clearSearch(): void {
    this.searchTerm = '';
    this.filteredGuides = this.guidesList;
  }
  
  goToGuideProfile(guideId: number): void {
    this.router.navigate(['/tourist/guide', guideId]);
  }
  
  goBack(): void {
    this.router.navigate(['/tourist/home']);
  }
}