import { Routes } from '@angular/router';
import { PresenceDashboardComponent } from './components/presence-dashboard/presence-dashboard';
import { LocationListComponent } from './components/location-list/location-list';

export const routes: Routes = [
    {
        path: '',
        component: LocationListComponent
    },
    {
        path: 'presence-dashboard/:locationId',
        component: PresenceDashboardComponent
    }
];
