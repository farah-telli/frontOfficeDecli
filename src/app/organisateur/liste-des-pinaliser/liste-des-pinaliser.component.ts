import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SidebarOrganisateurComponent } from '../../sidebar-organisateur/sidebar-organisateur.component';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Reservation, ReservationService } from '../../services/ReservationService';

@Component({
  selector: 'app-liste-des-pinaliser',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarOrganisateurComponent],
  templateUrl: './liste-des-pinaliser.component.html',
  styleUrls: ['./liste-des-pinaliser.component.css']
})
export class ListeDesPinaliserComponent implements OnInit, OnDestroy {
  penalises: Reservation[] = [];
  historiquePenalisations: any[] = [];
  isLoading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  // 🔍 Filtres
  searchTerm = '';
  selectedCoBuildSpace = '';
  selectedTitre = '';
  startDate = '';
  endDate = '';

  // ✅ Popup
  showPopup = false;
  popupExplanation = '';
  selectedPenalise?: Reservation;

  uniqueCoBuildSpaces: string[] = [];
  uniqueTitres: string[] = [];

  constructor(
    private router: Router,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    this.loadPenalises();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** ✅ Charge les réservations et filtre les "PENALIZED" */
  private loadPenalises(): void {
    this.isLoading = true;
    this.error = null;

    this.reservationService.getReservations()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Reservation[]) => {
          // 🔹 Filtrer uniquement les réservations pénalisées
          this.penalises = data.filter(r => r.status === 'PENALIZED');
          this.updateUniqueFilters();
          this.isLoading = false;
        },
        error: (err: any) => {
          console.error('Erreur lors du chargement des pénalisés:', err);
          this.error = 'Erreur lors du chargement des données';
          this.isLoading = false;
        }
      });
  }

  private updateUniqueFilters(): void {
    this.uniqueCoBuildSpaces = [...new Set(this.penalises.map(r => r.cobuildSpaceName))];
    this.uniqueTitres = [...new Set(this.penalises.map(r => r.moduleName))];
  }

  // ✅ Filtres dynamiques
  filteredReservations(): Reservation[] {
    return this.penalises.filter(r =>
      (!this.searchTerm ||
        r.childName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        r.parentName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        r.moduleName.toLowerCase().includes(this.searchTerm.toLowerCase())) &&
      (!this.selectedCoBuildSpace || r.cobuildSpaceName === this.selectedCoBuildSpace) &&
      (!this.selectedTitre || r.moduleName === this.selectedTitre) &&
      (!this.startDate || new Date(r.sessionDate) >= new Date(this.startDate)) &&
      (!this.endDate || new Date(r.sessionDate) <= new Date(this.endDate))
    );
  }

  // ✅ Tranche horaire
  getTrancheFromTime(time: string): string {
    if (!time) return '';
    if (['13', '14', '15', '16'].some(h => time.includes(h))) return '13-16';
    if (['08', '09', '10', '11'].some(h => time.includes(h))) return '08-12';
    return '';
  }

  // ✅ Popup pour explication
  openPopup(r: Reservation) {
    this.selectedPenalise = r;
    this.popupExplanation = '';
    this.showPopup = true;
  }

  confirmActivation() {
    if (this.selectedPenalise) {
      this.historiquePenalisations.push({
        parentName: this.selectedPenalise.parentName,
        childName: this.selectedPenalise.childName,
        phone: this.selectedPenalise.phone,
        dateActivation: new Date(),
        explication: this.popupExplanation
      });
      console.log("✅ Historique ajouté:", this.historiquePenalisations);
    }
    this.showPopup = false;
  }

  cancelPopup() {
    this.showPopup = false;
    this.popupExplanation = '';
  }

  toggleAllSelection(event: any) {
    const checked = event.target.checked;
    this.penalises.forEach(r => (r.selected = checked));
  }

  goToHistorique() {
    this.router.navigate(['/historique-penalisation'], {
      state: { historique: this.historiquePenalisations }
    });
  }

  logout() {
    localStorage.removeItem('token');
  }
}
