import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Subject, takeUntil } from 'rxjs';
import { OrganisateurService, ParentNonReserveDto } from '../../services/OrganisateurService';

@Component({
  selector: 'app-parent-non-reserve',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarOrganisateurComponent],
  templateUrl: './parent-non-reserve.component.html',
  styleUrls: ['./parent-non-reserve.component.css']
})
export class ParentNonReserveComponent implements OnInit, OnDestroy {
  parents: ParentNonReserveDto[] = [];
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // Champs pour filtres
  searchTerm: string = '';
  startDate: string = '';
  endDate: string = '';

  constructor(private organisateurService: OrganisateurService) {}

  ngOnInit(): void {
    this.loadNonReserveParents();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadNonReserveParents(): void {
    this.isLoading = true;
    this.error = null;

    const params = {
      searchTerm: this.searchTerm,
      startDate: this.startDate,
      endDate: this.endDate,
      page: 0,
      size: 1000
    };

    this.organisateurService.getNonRegisteringParents(params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.parents = response.content;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading non-reserve parents:', error);
          this.error = 'Erreur lors du chargement des parents';
          this.isLoading = false;
        }
      });
  }

  // ✅ Filtrage
  filteredParents() {
    return this.parents.filter(p =>
      (this.searchTerm === '' ||
        p.parentName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.childName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        p.cin.includes(this.searchTerm) ||
        p.phone.includes(this.searchTerm)) &&
      (this.startDate === '' || new Date(p.inscriptionDate) >= new Date(this.startDate)) &&
      (this.endDate === '' || new Date(p.inscriptionDate) <= new Date(this.endDate))
    );
  }

  onFilterChange(): void {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => {
      this.loadNonReserveParents();
    }, 300);
  }

  private filterTimeout: any;

  // ✅ Sélection multiple
  toggleAllSelection(event: any) {
    const checked = event.target.checked;
    this.filteredParents().forEach(p => (p.selected = checked));
  }

  logout() {
    console.log('Déconnexion...');
  }
}
