import { Routes } from '@angular/router';
import { SignInComponent } from './auth/sign-in/sign-in.component';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';
import { DashboardinstructeurComponent } from './instructeur/dashboardinstructeur/dashboardinstructeur.component';
import { OrganisateurDashboardComponent } from './organisateur/organisateur-dashboard/organisateur-dashboard.component';
import { ListeDePresenceComponent } from './organisateur/liste-de-presence/liste-de-presence.component';
import { ListeDeAnnulationComponent } from './organisateur/liste-de-annulation/liste-de-annulation.component';
import { ListeDesPinaliserComponent } from './organisateur/liste-des-pinaliser/liste-des-pinaliser.component';
import { ListeAbsenceComponent } from './organisateur/liste-absence/liste-absence.component';
import { ParentNonReserveComponent } from './organisateur/parent-non-reserve/parent-non-reserve.component';
import { HistoriquePenalisationComponent } from './organisateur/historique-penalisation/historique-penalisation.component';
import { DashboardAdminComponent } from './admin/dashboard-admin/dashboard-admin.component';
import { DashboardRegulationComponent } from './regulation/dashboard-regulation/dashboard-regulation.component';

export const routes: Routes = [
  { path: '', redirectTo: 'sign-in', pathMatch: 'full' },
  { path: 'sign-in', component: SignInComponent },

  // --- ADMIN ---
  {
    path: 'dashboard',
    component: DashboardAdminComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },

  // --- SUPERADMIN ---
  {
    path: 'list-users',
    loadComponent: () => import('./super-admin/user-list/user-list.component').then(m => m.UserListComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['SUPERADMIN'] }
  },

  // --- INSTRUCTOR ---
  {
    path: 'dashboardinstructeur',
    component: DashboardinstructeurComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['INSTRUCTOR'] }
  },

  // --- ORGANIZINGTEAM ---
  {
    path: 'dashboardorganisateur',
    component: OrganisateurDashboardComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'listedepresence',
    component: ListeDePresenceComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'listedannulation',
    component: ListeDeAnnulationComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'listedespinaliser',
    component: ListeDesPinaliserComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'listedesabsence',
    component: ListeAbsenceComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'parentnonreserve',
    component: ParentNonReserveComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },
  {
    path: 'historique-penalisation',
    component: HistoriquePenalisationComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ORGANIZINGTEAM'] }
  },

  // --- REGULATION TEAM ---
  {
    path: 'dashboard-regulation',
    component: DashboardRegulationComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['REGULATIONTEAM'] }
  }
];
