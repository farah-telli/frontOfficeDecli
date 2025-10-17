import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/AuthService';
import { FeedbackService } from '../../services/FeedbackService';
import { Feedback } from '../../models/feedback';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-avis-list',
  imports: [
    RouterModule,
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  templateUrl: './avis-list.component.html',
  styleUrls: ['./avis-list.component.css'],
})
export class AvisAdminComponent implements OnInit {
  avisList: Feedback[] = [];
  searchText: string = '';
  currentPage = 1;
  itemsPerPage = 9;
  sortOrder: 'asc' | 'desc' = 'asc';
  selectedModule: string = ''; 


  displayedColumns: string[] = [
    'parentName',
    'parentPhone',
    'moduleSession',
    'content',
    'rating',
    'submittedAt',
    'heure',
    'action',
  ];

  constructor(
    private feedbackService: FeedbackService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getAllFeedbacks().subscribe({
      next: (data) => {
        this.avisList = data;
        this.currentPage = 1;
      },
      error: (err) => {
        console.error('Erreur chargement avis', err);
      },
    });
  }

filteredAvis() {
  let filtered = this.avisList.filter(
    (a) =>
      (a.parentName?.toLowerCase() || '').includes(this.searchText.toLowerCase()) ||
      (a.content?.toLowerCase() || '').includes(this.searchText.toLowerCase()) ||
      (a.moduleName?.toLowerCase() || '').includes(this.searchText.toLowerCase())
  );

  if (this.selectedModule) {
    filtered = filtered.filter(a => a.moduleName === this.selectedModule);
  }

  filtered.sort((a, b) => {
    const dateA = new Date(a.submittedAt).getTime();
    const dateB = new Date(b.submittedAt).getTime();
    return this.sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
  });

  const start = (this.currentPage - 1) * this.itemsPerPage;
  return filtered.slice(start, start + this.itemsPerPage);
}


  applySort() {
    this.currentPage = 1;
  }

  get totalPages(): number {
    const filteredLength = this.avisList.filter(
      (a) =>
        (a.parentName?.toLowerCase() || '').includes(this.searchText.toLowerCase()) ||
        (a.content?.toLowerCase() || '').includes(this.searchText.toLowerCase()) ||
        (a.moduleName?.toLowerCase() || '').includes(this.searchText.toLowerCase())
    ).length;
    return Math.ceil(filteredLength / this.itemsPerPage);
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  TraiterAvis(avis: Feedback) {
    console.log('Supprimer avis:', avis);
  }

  logout() {
    this.authService.logout();
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }

getModules(): string[] {
  const modules = this.avisList
    .map(a => a.moduleName)
    .filter((m): m is string => m !== undefined && m !== null);
  return Array.from(new Set(modules));
}


}
