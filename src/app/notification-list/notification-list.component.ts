import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotificationService, Notification } from '../services/NotificationService';

@Component({
  selector: 'app-notification-list',
  imports: [],
  templateUrl: './notification-list.component.html',
  styleUrl: './notification-list.component.css'
})
export class NotificationListComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  unreadCount = 0;
  private subscriptions: Subscription[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    // S'abonner aux notifications
    this.subscriptions.push(
      this.notificationService.notifications$.subscribe(notifications => {
        this.notifications = notifications;
      })
    );

    this.subscriptions.push(
      this.notificationService.unreadCount$.subscribe(count => {
        this.unreadCount = count;
      })
    );

    // Initialiser Socket.IO (remplacez par les vraies valeurs)
    const userId = '1'; // Récupérer de l'auth service
    const role = 'PARENT'; // Récupérer de l'auth service
    const token = 'your-jwt-token'; // Récupérer de l'auth service
    
    this.notificationService.initializeSocket(userId, role, token);
    this.notificationService.requestNotificationPermission();

    // Charger les notifications initiales
    this.loadNotifications();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.notificationService.disconnect();
  }

  private loadNotifications(): void {
    const userId = 1; // Récupérer de l'auth service
    this.notificationService.getUserNotifications(userId).subscribe(notifications => {
      // Les notifications seront mises à jour via le BehaviorSubject
    });
  }

  markAsRead(notification: Notification): void {
    if (!notification.isRead) {
      this.notificationService.markAsRead(notification.id);
    }
  }

  markAllAsRead(): void {
    this.notifications
      .filter(n => !n.isRead)
      .forEach(n => this.notificationService.markAsRead(n.id));
  }

  sendTestNotification(): void {
    const userId = 1; // Récupérer de l'auth service
    this.notificationService.sendTestNotification(userId);
  }

  getIconClass(type: string): string {
    const iconMap: { [key: string]: string } = {
      'NEWS': 'fas fa-newspaper',
      'CANCELLATION': 'fas fa-times-circle',
      'FEEDBACK': 'fas fa-comment',
      'RESERVATION': 'fas fa-calendar-check',
      'REMINDER': 'fas fa-bell',
      'CHAT': 'fas fa-message',
      'PENALTY': 'fas fa-exclamation-triangle'
    };
    return iconMap[type] || 'fas fa-info-circle';
  }

  formatTime(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return diffMins <= 0 ? 'À l\'instant' : `Il y a ${diffMins} min`;
    } else if (diffHours < 24) {
      return `Il y a ${diffHours}h`;
    } else {
      return date.toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  }
}
