import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Subject, takeUntil, forkJoin } from 'rxjs';
import { OrganisateurService, OrganisateurPresenceDto, ModuleDto, CobuildSpaceDto } from '../../services/OrganisateurService';

@Component({
  selector: 'app-liste-absence',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent],
  templateUrl: './liste-absence.component.html',
  styleUrls: ['./liste-absence.component.css']
})
export class ListeAbsenceComponent implements OnInit, OnDestroy {
  absences: OrganisateurPresenceDto[] = [];
  isLoading = false;
  isLoadingFilters = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // 🔍 Filter properties
  searchTerm: string = '';
  selectedSpaceIds: number[] = [];
  selectedModuleIds: number[] = [];
  startDate: string = '';
  endDate: string = '';

  // 🆕 Dynamic filter options from backend
  availableModules: ModuleDto[] = [];
  availableSpaces: CobuildSpaceDto[] = [];

  constructor(private organisateurService: OrganisateurService) {}

  ngOnInit(): void {
    this.loadAbsences();
    this.loadFilterOptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ✅ Step 1: Load absences from backend
  loadAbsences(): void {
    this.isLoading = true;
    this.error = null;

    const params = {
      searchTerm: this.searchTerm,
      startDate: this.startDate,
      endDate: this.endDate,
      page: 0,
      size: 1000
    };

    this.organisateurService.getAttendance('absence', params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.absences = response.content;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading absences:', error);
          this.error = 'Erreur lors du chargement des absences';
          this.isLoading = false;
        }
      });
  }

  // ✅ Step 2: Load available filter options from backend
  private loadFilterOptions(): void {
    this.isLoadingFilters = true;

    forkJoin({
      modules: this.organisateurService.getModules(),
      spaces: this.organisateurService.getCobuildSpaces()
    }).pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ modules, spaces }) => {
          this.availableModules = modules;
          this.availableSpaces = spaces;
          this.isLoadingFilters = false;
        },
        error: (error) => {
          console.error('Error loading filter options:', error);
          this.isLoadingFilters = false;
        }
      });
  }

  // ✅ Step 3: Handle space selection
  onSpaceSelectionChange(event: any): void {
    const spaceId = parseInt(event.target.value);
    if (spaceId && !this.selectedSpaceIds.includes(spaceId)) {
      this.selectedSpaceIds.push(spaceId);
      this.applyFilters();
    }
    event.target.value = '';
  }

  // ✅ Step 4: Handle module selection
  onModuleSelectionChange(event: any): void {
    const moduleId = parseInt(event.target.value);
    if (moduleId && !this.selectedModuleIds.includes(moduleId)) {
      this.selectedModuleIds.push(moduleId);
      this.applyFilters();
    }
    event.target.value = '';
  }

  // ✅ Step 5: Apply all filters and get filtered data
  applyFilters(): void {
    this.isLoading = true;

    const params: any = {
      searchTerm: this.searchTerm,
      startDate: this.startDate,
      endDate: this.endDate,
      page: 0,
      size: 1000
    };

    if (this.selectedSpaceIds.length > 0) {
      params.selectedSpaceIds = this.selectedSpaceIds.join(',');
    }
    if (this.selectedModuleIds.length > 0) {
      params.selectedModuleIds = this.selectedModuleIds.join(',');
    }

    this.organisateurService.getAttendance('absence', params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.absences = response.content;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error applying filters:', error);
          this.error = 'Erreur lors de l\'application des filtres';
          this.isLoading = false;
        }
      });
  }

  // ✅ Step 6: Clear all filters
  clearFilters(): void {
    this.searchTerm = '';
    this.selectedSpaceIds = [];
    this.selectedModuleIds = [];
    this.startDate = '';
    this.endDate = '';
    this.loadAbsences();
  }

  // ✅ Get space name by ID
  getSpaceName(spaceId: number): string {
    const space = this.availableSpaces.find(s => s.spaceId === spaceId);
    return space ? space.name : 'Inconnu';
  }

  // ✅ Get module title by ID
  getModuleTitle(moduleId: number): string {
    const module = this.availableModules.find(m => m.id === moduleId);
    return module ? module.title : 'Inconnu';
  }

  // ✅ Check if filters are active
  hasActiveFilters(): boolean {
    return this.selectedSpaceIds.length > 0 ||
           this.selectedModuleIds.length > 0 ||
           this.searchTerm !== '' ||
           this.startDate !== '' ||
           this.endDate !== '';
  }

  // ✅ Get active filter count
  getActiveFilterCount(): number {
    let count = 0;
    if (this.selectedSpaceIds.length > 0) count++;
    if (this.selectedModuleIds.length > 0) count++;
    if (this.searchTerm !== '') count++;
    if (this.startDate !== '' || this.endDate !== '') count++;
    return count;
  }

  // ✅ Remove space filter
  removeSpaceFilter(spaceId: number): void {
    this.selectedSpaceIds = this.selectedSpaceIds.filter(id => id !== spaceId);
    this.applyFilters();
  }

  // ✅ Remove module filter
  removeModuleFilter(moduleId: number): void {
    this.selectedModuleIds = this.selectedModuleIds.filter(id => id !== moduleId);
    this.applyFilters();
  }

  // 🔍 Filtrage dynamique (client-side for additional filtering)
  filteredAbsences(): OrganisateurPresenceDto[] {
    return this.absences;
  }

  logout() {
    console.log('Déconnexion...');
  }

  // 🔹 Calcul tranche horaire
  getTrancheFromTime(time: string): string {
    if (!time) return '';
    if (time.includes('13') || time.includes('14') || time.includes('15') || time.includes('16')) {
      return '13-16';
    }
    if (time.includes('08') || time.includes('09') || time.includes('10') || time.includes('11')) {
      return '08-12';
    }
    return '';
  }

  toggleAllSelection(event: any) {
    const checked = event.target.checked;
    this.absences.forEach(r => r.selected = checked);
  }
}
