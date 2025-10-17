import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/AuthService';
import { ReservationService } from '../../services/ReservationService';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reservation-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './reservation-list.component.html',
  styleUrl: './reservation-list.component.css'
})
export class ReservationListComponent implements OnInit {
  reservations: any[] = [];

  searchTerm = '';
  selectedModule = '';
  selectedCobuild = '';
  selectedStatus = '';

  currentPage = 1;
  itemsPerPage = 10;

  uniqueModules: string[] = [];
  uniqueCobuildSpaces: string[] = [];

  constructor(
    private router: Router,
    private authService: AuthService,
    private reservationService: ReservationService
  ) {}

  ngOnInit() {
    this.loadReservations();
  }

  loadReservations() {
    this.reservationService.getReservations().subscribe((data: any[]) => {
      this.reservations = data;
      this.uniqueModules = [...new Set(data.map(r => r.moduleName))].sort();
      this.uniqueCobuildSpaces = [...new Set(data.map(r => r.cobuildSpaceName))].sort();
    });
  }

  get filteredReservations() {
    const filtered = this.reservations.filter(r => {
      const matchModule = !this.selectedModule || r.moduleName === this.selectedModule;
      const matchCobuild = !this.selectedCobuild || r.cobuildSpaceName === this.selectedCobuild;
      const matchStatus = !this.selectedStatus || r.status === this.selectedStatus;
      const matchSearch = !this.searchTerm || r.childName.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchModule && matchCobuild && matchStatus && matchSearch;
    });

    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return filtered.slice(start, end);
  }

  get totalPages(): number {
    const totalFiltered = this.reservations.filter(r => {
      const matchModule = !this.selectedModule || r.moduleName === this.selectedModule;
      const matchCobuild = !this.selectedCobuild || r.cobuildSpaceName === this.selectedCobuild;
      const matchStatus = !this.selectedStatus || r.status === this.selectedStatus;
      const matchSearch = !this.searchTerm || r.childName.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchModule && matchCobuild && matchStatus && matchSearch;
    }).length;

    return Math.ceil(totalFiltered / this.itemsPerPage);
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  getTrancheFromTime(time: string): string {
    if (!time) return '';
    const hour = parseInt(time.split(':')[0]);
    return hour >= 13 ? '13-16' : '8-12';
  }

  logout() {
    this.authService.logout();
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }
}
