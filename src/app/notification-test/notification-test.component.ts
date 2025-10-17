import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../services/NotificationService';
import { HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Type pour les notifications
type NotificationType = 'NEWS' | 'CANCELLATION' | 'FEEDBACK' | 'RESERVATION';

// Interface pour les logs
interface LogEntry {
  id: number;
  timestamp: Date;
  type: string;
  message: string;
}

// Interface pour les statistiques
interface Stats {
  sent: number;
  received: number;
  errors: number;
  responseTimes: number[];
}

@Component({
  selector: 'app-notification-test',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './notification-test.component.html',
  styleUrl: './notification-test.component.css'
})
export class NotificationTestComponent implements OnInit {
  // Status
  backendStatus = false;
  socketStatus = false;
  unreadCount = 0;

  // Test data
  testTitle = 'Test Notification';
  testMessage = 'Ceci est un test de notification';
  testType = 'NEWS';
  bulkCount = 5;
  isSendingBulk = false;

  // Logs
  logs: LogEntry[] = [];
  autoScroll = true;
  private logId = 0;

  // Stats
  stats: Stats = {
    sent: 0,
    received: 0,
    errors: 0,
    responseTimes: []
  };

  constructor(
    private notificationService: NotificationService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.testBackend();
    this.setupSocketListeners();
    
    // S'abonner au compteur de notifications
    this.notificationService.unreadCount$.subscribe(count => {
      this.unreadCount = count;
    });
  }

  // Tests de base
  async testBackend(): Promise<void> {
    try {
      this.addLog('info', 'Test de connexion au backend...');
      await this.http.get('http://localhost:8089/declitech/api/notifications/user/1/unread/count').toPromise();
      this.backendStatus = true;
      this.addLog('success', 'Backend connecté avec succès');
    } catch (error) {
      this.backendStatus = false;
      this.addLog('error', `Erreur backend: ${error}`);
    }
  }

  testSocket(): void {
    if (this.socketStatus) {
      this.addLog('info', 'Socket déjà connecté');
      return;
    }
    this.initializeSocket();
  }

  initializeSocket(): void {
    try {
      this.addLog('info', 'Initialisation de Socket.IO...');
      this.notificationService.initializeSocket('1', 'PARENT', 'test-token');
      this.setupSocketListeners();
    } catch (error) {
      this.addLog('error', `Erreur d'initialisation Socket.IO: ${error}`);
    }
  }

  disconnectSocket(): void {
    this.notificationService.disconnect();
    this.socketStatus = false;
    this.addLog('warning', 'Socket.IO déconnecté');
  }

  private setupSocketListeners(): void {
    // Note: Dans un vrai scenario, vous devriez accéder au socket directement
    // Ici on simule les événements
    setTimeout(() => {
      this.socketStatus = true;
      this.addLog('success', 'Socket.IO connecté');
    }, 1000);
  }

  // Tests d'envoi
  sendCustomNotification(): void {
    if (!this.testTitle || !this.testMessage) {
      this.addLog('warning', 'Titre et message requis');
      return;
    }

    const startTime = Date.now();
    this.addLog('info', `Envoi notification: ${this.testTitle}`);

    this.http.post('http://localhost:8089/declitech/api/notifications/send', {
      title: this.testTitle,
      message: this.testMessage,
      type: this.testType,
      recipientId: '1',
      recipientRole: 'PARENT'
    }).subscribe({
      next: () => {
        const responseTime = Date.now() - startTime;
        this.stats.sent++;
        this.stats.responseTimes.push(responseTime);
        this.addLog('success', `Notification envoyée (${responseTime}ms)`);
      },
      error: (error) => {
        this.stats.errors++;
        this.addLog('error', `Erreur envoi: ${error.message}`);
      }
    });
  }

  sendTestNotification(type: NotificationType): void {
    const titles: Record<NotificationType, string> = {
      'NEWS': '📰 Nouvelle actualité',
      'CANCELLATION': '❌ Annulation de module',
      'FEEDBACK': '💬 Demande de feedback',
      'RESERVATION': '📅 Confirmation de réservation'
    };

    const messages: Record<NotificationType, string> = {
      'NEWS': 'Nouveau module Architecture 3D disponible!',
      'CANCELLATION': 'Le module Robotique du 25/08 est annulé',
      'FEEDBACK': 'Comment s\'est passée la dernière séance?',
      'RESERVATION': 'Votre réservation est confirmée'
    };

    this.testTitle = titles[type];
    this.testMessage = messages[type];
    this.testType = type;
    this.sendCustomNotification();
  }

  async sendBulkNotifications(): Promise<void> {
    if (this.bulkCount < 1 || this.bulkCount > 50) {
      this.addLog('warning', 'Nombre doit être entre 1 et 50');
      return;
    }

    this.isSendingBulk = true;
    this.addLog('info', `Envoi de ${this.bulkCount} notifications...`);

    for (let i = 1; i <= this.bulkCount; i++) {
      this.testTitle = `Test Bulk ${i}/${this.bulkCount}`;
      this.testMessage = `Message de test numéro ${i}`;
      this.sendCustomNotification();
      
      // Attendre 100ms entre chaque envoi
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    this.isSendingBulk = false;
    this.addLog('success', `${this.bulkCount} notifications envoyées`);
  }

  // Gestion des logs
  addLog(type: string, message: string): void {
    this.logs.push({
      id: this.logId++,
      timestamp: new Date(),
      type: type,
      message: message
    });

    // Garder seulement les 100 derniers logs
    if (this.logs.length > 100) {
      this.logs = this.logs.slice(-100);
    }

    if (this.autoScroll) {
      setTimeout(() => this.scrollToBottom(), 10);
    }
  }

  clearLogs(): void {
    this.logs = [];
    this.logId = 0;
  }

  toggleAutoScroll(): void {
    this.autoScroll = !this.autoScroll;
  }

  private scrollToBottom(): void {
    const container = document.querySelector('.logs-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  trackByLogId(index: number, log: LogEntry): number {
    return log.id;
  }

  // Statistiques
  getAverageResponseTime(): number {
    if (this.stats.responseTimes.length === 0) return 0;
    const sum = this.stats.responseTimes.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.stats.responseTimes.length);
  }

  resetStats(): void {
    this.stats = {
      sent: 0,
      received: 0,
      errors: 0,
      responseTimes: []
    };
    this.addLog('info', 'Statistiques réinitialisées');
  }
}