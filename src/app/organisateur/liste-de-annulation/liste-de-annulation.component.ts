import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Subject, takeUntil } from 'rxjs';
import { Reservation, ReservationService } from '../../services/ReservationService';

@Component({
  selector: 'app-liste-de-annulation',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent],
  templateUrl: './liste-de-annulation.component.html',
  styleUrls: ['./liste-de-annulation.component.css']
})
export class ListeDeAnnulationComponent implements OnInit, OnDestroy {
  annulations: Reservation[] = [];
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  searchTerm = '';
  selectedCoBuildSpace = '';
  selectedTitre = '';
  startDate = '';
  endDate = '';

  uniqueCoBuildSpaces: string[] = [];
  uniqueTitres: string[] = [];

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.loadAnnulations();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** ✅ Récupère toutes les réservations, mais affiche seulement celles annulées */
  loadAnnulations(): void {
    this.isLoading = true;
    this.reservationService.getReservations()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Reservation[]) => {
          // 🔹 On garde seulement celles qui ont status = CANCELED
          this.annulations = data.filter(r => r.status === 'CANCELED');
          this.updateUniqueFilters();
          this.isLoading = false;
        },
        error: (err: any) => {
          console.error('Erreur chargement:', err);
          this.error = 'Erreur lors du chargement des annulations';
          this.isLoading = false;
        }
      });
  }

  private updateUniqueFilters(): void {
    this.uniqueCoBuildSpaces = [...new Set(this.annulations.map(r => r.cobuildSpaceName))];
    this.uniqueTitres = [...new Set(this.annulations.map(r => r.moduleName))];
  }

  filteredAnnulations(): Reservation[] {
    return this.annulations.filter(r =>
      (!this.searchTerm || r.childName.toLowerCase().includes(this.searchTerm.toLowerCase())) &&
      (!this.selectedCoBuildSpace || r.cobuildSpaceName === this.selectedCoBuildSpace) &&
      (!this.selectedTitre || r.moduleName === this.selectedTitre) &&
      (!this.startDate || new Date(r.sessionDate) >= new Date(this.startDate)) &&
      (!this.endDate || new Date(r.sessionDate) <= new Date(this.endDate))
    );
  }

  onFilterChange(): void {}

  getTrancheFromTime(time: string): string {
    if (!time) return '';
    if (time.startsWith('13') || time.startsWith('14') || time.startsWith('15') || time.startsWith('16')) return '13-16';
    if (time.startsWith('08') || time.startsWith('09') || time.startsWith('10') || time.startsWith('11')) return '08-12';
    return '';
  }

  toggleAllSelection(event: any): void {
    const checked = event.target.checked;
    this.annulations.forEach(r => (r.selected = checked));
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}
