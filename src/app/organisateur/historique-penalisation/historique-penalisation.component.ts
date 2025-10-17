import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { OrganisateurService, OrganisateurPenaltyDto, Page } from '../../services/OrganisateurService';
import { PaginationComponent } from '../../shared/pagination/pagination.component';

@Component({
  selector: 'app-historique-penalisation',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent, PaginationComponent],
  templateUrl: './historique-penalisation.component.html',
  styleUrls: ['./historique-penalisation.component.css']
})
export class HistoriquePenalisationComponent implements OnInit, OnDestroy {
  historique: OrganisateurPenaltyDto[] = [];
  paginationInfo: Page<OrganisateurPenaltyDto> | null = null;
  currentPage = 0;
  pageSize = 10;
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // 🔍 Filtres
  searchTerm: string = '';
  startDate: string = '';
  endDate: string = '';

  constructor(
    private router: Router,
    private organisateurService: OrganisateurService
  ) {
    const nav = this.router.getCurrentNavigation();
    this.historique = nav?.extras?.state?.['historique'] || [];
  }

  ngOnInit(): void {
    this.loadHistorique();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ✅ Load historique from backend with pagination
  loadHistorique(page: number = this.currentPage, size: number = this.pageSize): void {
    this.isLoading = true;
    this.error = null;

    const params = {
      searchTerm: this.searchTerm,
      startDate: this.startDate,
      endDate: this.endDate,
      active: true,
      page: page,
      size: size
    };

    this.organisateurService.getPenalisations(params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.historique = response.content;
          this.paginationInfo = response;
          this.currentPage = response.number;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading historique:', error);
          this.error = 'Erreur lors du chargement de l\'historique';
          this.isLoading = false;
        }
      });
  }

  // ✅ Pagination handler
  onPageChange(event: {page: number, size: number}): void {
    this.currentPage = event.page;
    this.pageSize = event.size;
    this.loadHistorique(event.page, event.size);
  }

  // ✅ Reload data when filters change
  onFilterChange(): void {
    // Reset to first page when filters change
    this.currentPage = 0;
    this.loadHistorique(0, this.pageSize);
  }

  private filterTimeout: any;

  logout() {
    console.log('Déconnexion...');
  }
}
