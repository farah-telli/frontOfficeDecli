import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { HttpClient } from '@angular/common/http';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  timestamp: string;
  isRead: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
private socket!: Socket;
// 
  private apiUrl = 'http://localhost:8089/declitech/api/notifications';
  private socketUrl = 'http://localhost:9092';
  
  // Subjects pour les notifications
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  private unreadCountSubject = new BehaviorSubject<number>(0);
  
  public notifications$ = this.notificationsSubject.asObservable();
  public unreadCount$ = this.unreadCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Initialiser la connexion Socket.IO
  initializeSocket(userId: string, role: string, token: string): void {
    this.socket = io(this.socketUrl, {
      query: {
        userId: userId,
        role: role,
        token: token
      }
    });

    // Écouter les événements
    this.socket.on('connect', () => {
      console.log('Connected to Socket.IO server');
      
      // Rejoindre les rooms
      this.socket.emit('join_room', {
        userId: userId,
        role: role
      });
    });

    // Recevoir les nouvelles notifications
    this.socket.on('notification', (data: Notification) => {
      console.log('New notification received:', data);
      this.addNotificationToList(data);
      this.showToastNotification(data);
    });

    // Recevoir les notifications non lues
    this.socket.on('unread_notifications', (notifications: Notification[]) => {
      this.notificationsSubject.next(notifications);
      this.unreadCountSubject.next(notifications.filter(n => !n.isRead).length);
    });

    // Confirmation de lecture
    this.socket.on('notification_read', (data: { id: number }) => {
      this.updateNotificationStatus(data.id, true);
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from Socket.IO server');
    });
  }

  // Ajouter notification à la liste
  private addNotificationToList(notification: Notification): void {
    const current = this.notificationsSubject.value;
    const updated = [notification, ...current];
    this.notificationsSubject.next(updated);
    this.updateUnreadCount();
  }

  // Afficher toast notification
  private showToastNotification(notification: Notification): void {
    // Utiliser Angular Material Snackbar ou autre système de toast
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/assets/icons/declitech-logo.png'
      });
    }
  }

  // Mettre à jour le statut d'une notification
  private updateNotificationStatus(id: number, isRead: boolean): void {
    const current = this.notificationsSubject.value;
    const updated = current.map(n => 
      n.id === id ? { ...n, isRead } : n
    );
    this.notificationsSubject.next(updated);
    this.updateUnreadCount();
  }

  // Mettre à jour le compteur non lues
  private updateUnreadCount(): void {
    const unreadCount = this.notificationsSubject.value.filter(n => !n.isRead).length;
    this.unreadCountSubject.next(unreadCount);
  }

  // API REST Methods
  getUserNotifications(userId: number): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/user/${userId}`);
  }

  getUnreadNotifications(userId: number): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/user/${userId}/unread`);
  }

  getUnreadCount(userId: number): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}/user/${userId}/unread/count`);
  }

  markAsRead(notificationId: number): void {
    this.http.put(`${this.apiUrl}/${notificationId}/read`, {}).subscribe();
    
    // Émettre aussi via Socket.IO pour mise à jour temps réel
    if (this.socket) {
      this.socket.emit('mark_read', { notificationId: notificationId.toString() });
    }
  }

  sendTestNotification(userId: number): void {
    this.http.post(`${this.apiUrl}/test?userId=${userId}`, {}).subscribe();
  }

  // Déconnecter Socket.IO
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

  // Demander permission pour notifications navigateur
  requestNotificationPermission(): void {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }
}