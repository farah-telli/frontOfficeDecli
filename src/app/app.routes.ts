import { Routes } from '@angular/router';
import { PresenceDashboardComponent } from './components/presence-dashboard/presence-dashboard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'presence',
        pathMatch: 'full'
    },
    {
        path: 'presence',
        component: PresenceDashboardComponent
    }
];