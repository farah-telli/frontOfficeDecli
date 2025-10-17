import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotificationService } from '../services/NotificationService';
import { NotificationListComponent } from "../notification-list/notification-list.component";

@Component({
  selector: 'app-notification-badge',
  imports: [NotificationListComponent],
  templateUrl: './notification-badge.component.html',
  styleUrl: './notification-badge.component.css'
})
export class NotificationBadgeComponent implements OnInit, OnDestroy {
  unreadCount = 0;
  showNotifications = false;
  private subscription!: Subscription;

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.subscription = this.notificationService.unreadCount$.subscribe(count => {
      this.unreadCount = count;
    });

    // Fermer dropdown au clic extérieur
    document.addEventListener('click', this.onDocumentClick.bind(this));
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    document.removeEventListener('click', this.onDocumentClick.bind(this));
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  private onDocumentClick(event: Event): void {
    this.showNotifications = false;
  }
}
