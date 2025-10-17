import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Subject, forkJoin, takeUntil } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { OrganisateurService, OrganisateurReservationDto, ModuleDto, CobuildSpaceDto } from '../../services/OrganisateurService';
import { ReservationService } from '../../services/ReservationService';

@Component({
  selector: 'app-organisateur-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent],
  templateUrl: './organisateur-dashboard.component.html',
  styleUrls: ['./organisateur-dashboard.component.css']
})
export class OrganisateurDashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  reservations: OrganisateurReservationDto[] = [];
  availableModules: ModuleDto[] = [];
  availableSpaces: CobuildSpaceDto[] = [];

  isLoading = false;
  isLoadingFilters = false;
  error: string | null = null;

  searchTerm = '';
  selectedSpaceIds: number[] = [];
  selectedModuleIds: number[] = [];
  startDate = '';
  endDate = '';

  showAddPopup = false;
  newReservation: any = {
    childName: '',
    parentName: '',
    phone: '',
    moduleName: '',
    cobuildSpaceName: '',
    sessionDate: '',
    sessionTime: '',
    status: 'Réservé',
    annule: false
  };

  modulesDisponibles: string[] = ['Robotique', 'IA', 'Design 3D', 'Programmation Web', 'Mathématiques'];
  cobuildSpacesDisponibles: string[] = ['Ariana S1', 'Lac S2', 'Sousse S3', 'Manouba S4'];

  constructor(
    private organisateurService: OrganisateurService,
    private reservationService: ReservationService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadReservedReservations(); // ✅ changement ici
    this.loadFilterOptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ✅ Charger uniquement les réservations avec status = "RESERVED"
  private loadReservedReservations(): void {
    this.isLoading = true;
    this.reservationService.getReservations()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: any) => {
          console.log('📦 Toutes les réservations reçues:', res);

          let allReservations: any[] = [];
          if (Array.isArray(res)) {
            allReservations = res;
          } else if (res && Array.isArray(res.content)) {
            allReservations = res.content;
          }

          // 🔹 Filtrer uniquement les réservations "RESERVED"
          this.reservations = allReservations.filter(r =>
            r.status?.toUpperCase() === 'RESERVED'
          );

          console.log('🎯 Réservations filtrées (RESERVED):', this.reservations);
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur chargement réservations:', err);
          this.error = 'Erreur lors du chargement des réservations';
          this.isLoading = false;
        }
      });
  }

  private loadFilterOptions(): void {
    this.isLoadingFilters = true;
    forkJoin({
      modules: this.organisateurService.getModules(),
      spaces: this.organisateurService.getCobuildSpaces()
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ modules, spaces }) => {
          this.availableModules = modules || [];
          this.availableSpaces = spaces || [];
          this.isLoadingFilters = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoadingFilters = false;
        }
      });
  }

  // === FILTRES ===
  onSpaceSelectionChange(event: any): void {
    const spaceId = Number(event.target.value);
    if (spaceId && !this.selectedSpaceIds.includes(spaceId)) {
      this.selectedSpaceIds.push(spaceId);
      this.applyFilters();
    }
  }

  onModuleSelectionChange(event: any): void {
    const moduleId = Number(event.target.value);
    if (moduleId && !this.selectedModuleIds.includes(moduleId)) {
      this.selectedModuleIds.push(moduleId);
      this.applyFilters();
    }
  }

  removeSpaceFilter(spaceId: number): void {
    this.selectedSpaceIds = this.selectedSpaceIds.filter(id => id !== spaceId);
    this.applyFilters();
  }

  removeModuleFilter(moduleId: number): void {
    this.selectedModuleIds = this.selectedModuleIds.filter(id => id !== moduleId);
    this.applyFilters();
  }

  applyFilters(): void {
    console.log('Filtres appliqués:', {
      search: this.searchTerm,
      spaces: this.selectedSpaceIds,
      modules: this.selectedModuleIds,
      startDate: this.startDate,
      endDate: this.endDate
    });
  }

  hasActiveFilters(): boolean {
    return (
      this.selectedSpaceIds.length > 0 ||
      this.selectedModuleIds.length > 0 ||
      this.searchTerm.trim() !== '' ||
      this.startDate !== '' ||
      this.endDate !== ''
    );
  }

  clearFilters(): void {
    this.selectedSpaceIds = [];
    this.selectedModuleIds = [];
    this.searchTerm = '';
    this.startDate = '';
    this.endDate = '';
    this.applyFilters();
  }

  getModuleTitle(moduleId: number): string {
    const module = this.availableModules.find(m => m.id === moduleId);
    return module ? module.title : 'Inconnu';
  }

  getSpaceName(spaceId: number): string {
    const space = this.availableSpaces.find(s => s.spaceId === spaceId);
    return space ? space.name : 'Inconnu';
  }

  openAddPopup(): void {
    this.showAddPopup = true;
    this.newReservation = {
      childName: '',
      parentName: '',
      phone: '',
      moduleName: this.modulesDisponibles[0],
      cobuildSpaceName: this.cobuildSpacesDisponibles[0],
      sessionDate: '',
      sessionTime: '',
      status: 'Réservé',
      annule: false
    };
  }

  cancelAdd(): void {
    this.showAddPopup = false;
  }

  addReservation(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Vous devez être connecté pour ajouter une réservation.');
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    this.http.post('http://localhost:8089/declitech/api/reservations/organisateur', this.newReservation, { headers })
      .subscribe({
        next: () => {
          alert('✅ Réservation ajoutée avec succès');
          this.showAddPopup = false;
          this.loadReservedReservations(); // ✅ recharge la liste RESERVED
        },
        error: (err) => {
          console.error('Erreur ajout réservation:', err);
          if (err.status === 401) {
            alert('❌ Erreur 401 : Token invalide ou expiré. Veuillez vous reconnecter.');
          } else {
            alert('❌ Erreur lors de l’ajout de la réservation.');
          }
        }
      });
  }

  onAnnulerSeance(r: any): void {
    r.annule = !r.annule;
    r.status = r.annule ? 'Annulé' : 'Réservé';
  }

  toggleAllSelection(event: any): void {
    const checked = event.target.checked;
    this.reservations.forEach(r => (r.selected = checked));
  }

  filteredReservations(): any[] {
    if (!Array.isArray(this.reservations)) return [];
    return this.reservations;
  }

  logout(): void {
    console.log('Déconnexion...');
    localStorage.removeItem('token');
  }
  getActiveFilterCount(): number {
  return this.selectedSpaceIds.length + this.selectedModuleIds.length;
}


  getTrancheFromTime(time: string): string {
    if (time?.includes('13') || time?.includes('14')) return '13-16';
    if (time?.includes('08') || time?.includes('09')) return '08-12';
    return '';
  }
}
