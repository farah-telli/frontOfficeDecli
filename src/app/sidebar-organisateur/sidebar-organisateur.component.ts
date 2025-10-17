import { Component, EventEmitter, Output } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar-organisateur',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar-organisateur.component.html',
  styleUrls: ['./sidebar-organisateur.component.css']
})
export class SidebarOrganisateurComponent {
  @Output() logoutEvent = new EventEmitter<void>();

  logout() {
    this.logoutEvent.emit();
  }
}
