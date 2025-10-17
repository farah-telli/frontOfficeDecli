import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Subject, takeUntil } from 'rxjs';
import { Reservation, ReservationService } from '../../services/ReservationService';
import { PaginationComponent } from '../../shared/pagination/pagination.component';

@Component({
  selector: 'app-liste-de-presence',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent, PaginationComponent],
  templateUrl: './liste-de-presence.component.html',
  styleUrls: ['./liste-de-presence.component.css']
})
export class ListeDePresenceComponent implements OnInit, OnDestroy {

  reservations: Reservation[] = [];
  filteredList: Reservation[] = [];
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // Filtres
  selectedCoBuildSpace = '';
  selectedTitre = '';
  searchTerm = '';
  startDate = '';
  endDate = '';

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.loadCompletedReservations();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ✅ Charger les réservations avec status = "COMPLETED"
  loadCompletedReservations(): void {
    this.isLoading = true;
    this.reservationService.getReservations()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          console.log('📦 Toutes les réservations:', data);
          // 👉 On garde uniquement celles terminées
          this.reservations = data.filter(r => r.status === 'COMPLETED');
          this.filteredList = [...this.reservations];
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur chargement réservations:', err);
          this.error = 'Erreur lors du chargement des réservations';
          this.isLoading = false;
        }
      });
  }

  // ✅ Filtres dynamiques
  onFilterChange(): void {
    const search = this.searchTerm.toLowerCase();
    this.filteredList = this.reservations.filter(r =>
      (this.selectedCoBuildSpace === '' || r.cobuildSpaceName === this.selectedCoBuildSpace) &&
      (this.selectedTitre === '' || r.moduleName === this.selectedTitre) &&
      (this.searchTerm === '' || r.childName.toLowerCase().includes(search)) &&
      (!this.startDate || new Date(r.sessionDate) >= new Date(this.startDate)) &&
      (!this.endDate || new Date(r.sessionDate) <= new Date(this.endDate))
    );
  }

  getTrancheFromTime(time: string): string {
    if (!time) return '';
    if (time.includes('13') || time.includes('14') || time.includes('15') || time.includes('16')) return '13-16';
    if (time.includes('08') || time.includes('09') || time.includes('10') || time.includes('11')) return '08-12';
    return '';
  }

  toggleAllSelection(event: any): void {
    const checked = event.target.checked;
    this.filteredList.forEach(r => r.selected = checked);
  }

  logout(): void {
    console.log('Déconnexion...');
    localStorage.removeItem('token');
  }

  get uniqueCoBuildSpaces(): string[] {
    return [...new Set(this.reservations.map(r => r.cobuildSpaceName))];
  }

  get uniqueTitres(): string[] {
    return [...new Set(this.reservations.map(r => r.moduleName))];
  }
}
