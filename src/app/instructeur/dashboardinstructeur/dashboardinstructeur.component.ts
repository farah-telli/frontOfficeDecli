import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { ChildService } from '../../services/tracking.service';
import { ModuleService, ModuleResponse } from '../../services/ModuleService';
import { CobuildSpaceService, CobuildSpace } from '../../services/CobuildSpaceService';
import { PupilMonitoringData } from '../../models/child';
import { GenericFilterRequest } from '../../models/generic-filter-request';
import { PageableRequest } from '../../models/PageableRequest';
import { ApiResponse, Page } from '../../models/api-response';
import { FIELD_NIVEAU, FIELD_COBUILD_SPACE, FIELD_MODULE, FIELD_PRENOM, FIELD_NOM } from './const';

@Component({
  selector: 'app-dashboardinstructeur',
  templateUrl: './dashboardinstructeur.component.html',
  imports: [CommonModule, FormsModule, NgxPaginationModule],
  styleUrls: ['./dashboardinstructeur.component.css']
})
export class DashboardinstructeurComponent implements OnInit {
  searchTerm: string = '';
  selectedTitre: string = '';
  selectedModule: string = '';
  selectedSpace: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  // API data properties
  pupilData: PupilMonitoringData[] = [];
  totalElements: number = 0;
  isLoading: boolean = false;

  // 📦 Modules (dans la sidebar) - fetched from API
  modulesDisponibles: ModuleResponse[] = [];

  // 🏷️ Titres (dans la filter bar) - static
  titresDisponibles: string[] = ["Explorateur", "Architecte", "Leader", "Innovateur", "Ambassadeur"];

  // 🏢 CoBuild Spaces - fetched from API
  spacesDisponibles: CobuildSpace[] = [];

  constructor(
    private childService: ChildService,
    private moduleService: ModuleService,
    private cobuildSpaceService: CobuildSpaceService
  ) {}

  ngOnInit(): void {
    this.loadModules();
    this.loadSpaces();
    this.loadPupilData();
  }

  private loadModules(): void {
    // TODO: Get instructor ID from auth service
    const instructorId = '1'; // Placeholder
    this.moduleService.getAllModulesForInstructor(instructorId, 0, 100).subscribe({
      next: (page) => {
        this.modulesDisponibles = page.content;
      },
      error: (error) => {
        console.error('Error loading modules:', error);
      }
    });
  }

  private loadSpaces(): void {
    this.cobuildSpaceService.getAllCobuildSpaces().subscribe({
      next: (spaces) => {
        this.spacesDisponibles = spaces;
      },
      error: (error) => {
        console.error('Error loading spaces:', error);
      }
    });
  }

  private loadPupilData(): void {
    this.isLoading = true;
    const filter = this.buildFilter();
    const pageable = new PageableRequest(this.currentPage - 1, this.itemsPerPage);

    this.childService.trackingFilter(filter, pageable).subscribe({
      next: (response) => {
        this.pupilData = response.data.content;
        this.totalElements = response.data.totalElements;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading pupil data:', error);
        this.isLoading = false;
      }
    });
  }

  private buildFilter(): GenericFilterRequest {
    const filter = new GenericFilterRequest();

    if (this.selectedTitre) {
      filter.addFilter(FIELD_NIVEAU, 'eq', [this.selectedTitre]);
    }

    if (this.selectedSpace) {
      filter.addFilter(FIELD_COBUILD_SPACE, 'eq', [this.selectedSpace]);
    }

    if (this.searchTerm) {
      // Search in both prenom and nom
      const orFilter = new GenericFilterRequest();
      orFilter.addFilter(FIELD_PRENOM, 'like', [`%${this.searchTerm}%`]);
      orFilter.addFilter(FIELD_NOM, 'like', [`%${this.searchTerm}%`]);
      filter.addOr(orFilter);
    }

    return filter;
  }

  logout(): void {
    console.log('Déconnexion...');
  }

  // 🔍 Filtrage is now handled by the API, so just return the data
  filteredModules(): PupilMonitoringData[] {
    return this.pupilData;
  }

  filterByModule(module: ModuleResponse): void {
    this.selectedModule = module.title; // Assuming ModuleResponse has title
    this.loadPupilData(); // Reload data with new filter
  }

  onFilterChange(): void {
    this.loadPupilData(); // Reload data when any filter changes
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadPupilData();
  }

  // Save functionality for editable fields
  saveTitre(pupil: PupilMonitoringData, newTitre: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { niveau: newTitre }).subscribe({
      next: () => {
        pupil.niveau = newTitre;
      },
      error: (error) => {
        console.error('Error updating titre:', error);
      }
    });
  }

  saveSpace(pupil: PupilMonitoringData, newSpace: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { coBuildSpace: newSpace }).subscribe({
      next: () => {
        pupil.coBuildSpace = newSpace;
      },
      error: (error) => {
        console.error('Error updating space:', error);
      }
    });
  }

  saveDateDerniereSeance(pupil: PupilMonitoringData, newDate: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { dateDerniereSeance: new Date(newDate) }).subscribe({
      next: () => {
        pupil.dateDerniereSeance = new Date(newDate);
      },
      error: (error) => {
        console.error('Error updating date:', error);
      }
    });
  }

  saveFollowUpReport(pupil: PupilMonitoringData, newReport: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { followUpReport: newReport }).subscribe({
      next: () => {
        pupil.followUpReport = newReport;
      },
      error: (error) => {
        console.error('Error updating follow up report:', error);
      }
    });
  }

  saveClassroomName(pupil: PupilMonitoringData, newName: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { classroom: { ...pupil.classroom, name: newName } }).subscribe({
      next: () => {
        pupil.classroom.name = newName;
      },
      error: (error) => {
        console.error('Error updating classroom name:', error);
      }
    });
  }

  saveClassroomPassword(pupil: PupilMonitoringData, newPassword: string): void {
    if (!pupil.id) return;
    this.childService.partialUpdateTrackingSheet(pupil.id, { classroom: { ...pupil.classroom, password: newPassword } }).subscribe({
      next: () => {
        pupil.classroom.password = newPassword;
      },
      error: (error) => {
        console.error('Error updating classroom password:', error);
      }
    });
  }

  // For now, disable toggle all since we don't have checked property in PupilMonitoringData
  toggleAllSelection(): void {
    // TODO: Implement if needed
    console.log('Toggle all selection not implemented yet');
  }

  // 🎖️ Attribution des couleurs aux titres
  getTitreClass(titre: string): string {
    switch (titre) {
      case 'Explorateur': return 'badge gray';
      case 'Architecte': return 'badge green';
      case 'Leader': return 'badge blue';
      case 'Innovateur': return 'badge yellow';
      case 'Ambassadeur': return 'badge red';
      default: return '';
    }
  }

  // Event handlers for template
  onTitreChange(pupil: PupilMonitoringData, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.saveTitre(pupil, value);
  }

  onClassroomNameChange(pupil: PupilMonitoringData, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.saveClassroomName(pupil, value);
  }

  onClassroomPasswordChange(pupil: PupilMonitoringData, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.saveClassroomPassword(pupil, value);
  }

  onSpaceChange(pupil: PupilMonitoringData, event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.saveSpace(pupil, value);
  }

  onDateChange(pupil: PupilMonitoringData, value: string): void {
    this.saveDateDerniereSeance(pupil, value);
  }

  onFollowUpChange(pupil: PupilMonitoringData, event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.saveFollowUpReport(pupil, value);
  }

  // Helper methods for template
  getEnfantName(pupil: PupilMonitoringData): string {
    return `${pupil.prenom} ${pupil.nom}`;
  }

  formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  }
}
