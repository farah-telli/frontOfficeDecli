import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AuthService } from '../../services/AuthService';
import { CancelWeekRequest, ModuleSessionService } from './../../services/ModuleSessionService';

export interface FlatModuleSession {
  id: number;
  jour: string;
  heure: string;
  coBuildSpaceName: string;
  moduleTitle: string;
  instructeurs: string[];
  tranche: string;
  actif?: boolean;
  annule?: boolean;
  checked?: boolean;
  moduleId: number;
  coBuildSpaceId: number;
  date: Date;
  capacity?: number;     
  enrolledCount?: number; 
}


@Component({
  selector: 'app-module-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    NgxPaginationModule,
    MatSnackBarModule
  ],
  templateUrl: './module-admin.component.html',
  styleUrls: ['./module-admin.component.css']
})
export class ModuleAdminComponent {
  searchTerm = '';
  modules: FlatModuleSession[] = [];
  currentPage = 1;
  itemsPerPage = 6;

  selectedCoBuildSpace = '';
  selectedModule = '';
  selectedInstructor = '';

  uniqueCoBuildSpaces: string[] = [];
  uniqueModules: string[] = [];
  uniqueInstructors: string[] = [];

  constructor(
    private router: Router,
    private authService: AuthService,
    private moduleSessionService: ModuleSessionService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadModules();
  }

loadModules() {
  this.moduleSessionService.getAllSessions().subscribe(
    (sessions: any[]) => {
      console.log('Sessions backend:', sessions); 

      this.modules = sessions.map((s) => ({
  id: s.id,
  jour: s.jour,
  heure: s.heure,
  coBuildSpaceName: s.coBuildSpaceName,
  moduleTitle: s.moduleTitle,
  instructeurs: s.instructeurs || [],
  tranche: s.formattedTranche || s.tranche,
  actif: !!s.isActive,
  annule: s.isAnnule === true || s.isAnnule === 1,
  checked: false,
  capacity: Number(s.capcity ?? s.capacity ?? 0),       
  enrolledCount: Number(s.enrolledCount ?? 0),           
  moduleId: s.moduleId,
  coBuildSpaceId: s.coBuildSpaceId,
  date: s.date ? new Date(s.date) : new Date()
}));


      this.extractUniqueFilters();
    },
    (err) => {
      console.error('Erreur chargement sessions', err);
      this.modules = [];
    }
  );
}




  extractUniqueFilters() {
    this.uniqueCoBuildSpaces = [...new Set(this.modules.map(s => s.coBuildSpaceName))];
    this.uniqueModules = [...new Set(this.modules.map(s => s.moduleTitle))];
    this.uniqueInstructors = [...new Set(this.modules.flatMap(s => s.instructeurs))];
  }

  filteredModules(): FlatModuleSession[] {
    return this.modules.filter(session => {
      const searchLower = this.searchTerm.toLowerCase();
      const matchSearch =
        !this.searchTerm ||
        session.moduleTitle.toLowerCase().includes(searchLower) ||
        session.coBuildSpaceName.toLowerCase().includes(searchLower) ||
        session.instructeurs.some(instr => instr.toLowerCase().includes(searchLower));

      const matchCoBuild = !this.selectedCoBuildSpace || session.coBuildSpaceName === this.selectedCoBuildSpace;
      const matchModule = !this.selectedModule || session.moduleTitle === this.selectedModule;
      const matchInstructor = !this.selectedInstructor || session.instructeurs.includes(this.selectedInstructor);

      return matchSearch && matchCoBuild && matchModule && matchInstructor;
    });
  }

  logout() {
    this.authService.logout();
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }

  toggleAllSelection() {
    const allChecked = this.modules.every(m => m.checked);
    this.modules.forEach(m => m.checked = !allChecked);
  }

  getInstructorsList(instrs: string[]): string {
    return instrs.length > 0 ? instrs.join(', ') : 'Aucun';
  }

  onActiver(session: FlatModuleSession) {
    this.moduleSessionService.activerSession(session.id).subscribe(
      updatedSession => {
        const index = this.modules.findIndex(m => m.id === updatedSession.id);
        if (index !== -1) this.modules[index].actif = true;
        this.showToast('Session activée avec succès !');
      },
      error => {
        this.showToast("Erreur lors de l'activation de la session", true);
        console.error(error);
      }
    );
  }

  onDesactiver(session: FlatModuleSession) {
    this.moduleSessionService.desactiverSession(session.id).subscribe(
      () => {
        session.actif = false;
        this.showToast('Session désactivée avec succès !');
      },
      error => {
        this.showToast("Erreur lors de la désactivation de la session", true);
        console.error(error);
        session.actif = true;
      }
    );
  }

onAnnulerSeance(session: FlatModuleSession) {
  this.toggleAnnulation(session);
}

toggleAnnulation(session: FlatModuleSession) {
  if (!session.id || !session.moduleId || !session.coBuildSpaceId) {
    this.showToast('Session invalide pour annulation', true);
    return;
  }

  session.annule = !session.annule;

  const startDate = session.date
    ? new Date(session.date).toISOString().split('T')[0]
    : new Date().toISOString().split('T')[0];

  const request: CancelWeekRequest = {
    startDate: startDate,
    moduleId: session.moduleId,
    coBuildSpaceId: session.coBuildSpaceId
  };

  this.moduleSessionService.annulerSeance(request).subscribe({
    next: (updatedSessions) => {
      updatedSessions.forEach(updatedSession => {
        const index = this.modules.findIndex(m => m.id === updatedSession.id);
        if (index !== -1) {
          this.modules[index].annule = updatedSession.annule;
        }
      });
      const msg = session.annule ? 'Session annulée' : 'Annulation retirée';
      this.showToast(msg);
    },
    error: (err) => {
      session.annule = !session.annule;
      console.error(err);
      this.showToast('Erreur lors de l’annulation des sessions', true);
    }
  });
}





  private showToast(message: string, isError: boolean = false) {
    this.snackBar.open(message, 'Fermer', {
      duration: 3000,
      panelClass: isError ? 'error-snackbar' : 'success-snackbar'
    });
  }


  
}
