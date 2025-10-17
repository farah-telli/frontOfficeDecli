import { Component } from '@angular/core';
import { AuthService } from '../../services/AuthService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-regulation',
  imports: [],
  templateUrl: './dashboard-regulation.component.html',
  styleUrl: './dashboard-regulation.component.css'
})
export class DashboardRegulationComponent {

  constructor(  private router: Router, private authService: AuthService){}

    logout() {
    this.authService.logout();
    alert('Déconnexion réussie');
    this.router.navigate(['/login']);
  }
}
