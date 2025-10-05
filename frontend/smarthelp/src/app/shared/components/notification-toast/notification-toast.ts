import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { NotificationService } from '../../../core/services/notification.service';
import { Subject, takeUntil, timer } from 'rxjs';

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration: number;
  timestamp: Date;
}

@Component({
  selector: 'app-notification-toast',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './notification-toast.html',
  styleUrl: './notification-toast.css',
})
export class NotificationToastComponent implements OnInit, OnDestroy {
  notifications: ToastNotification[] = [];
  private destroy$ = new Subject<void>();

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    // Écouter les notifications du service
    this.notificationService.notifications$
      .pipe(takeUntil(this.destroy$))
      .subscribe((notifications) => {
        notifications.forEach((notification) => {
          this.addNotification({
            type: notification.type,
            title: notification.title,
            message: notification.message,
            duration: 5000,
          });
        });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  addNotification(notification: Omit<ToastNotification, 'id' | 'timestamp'>): void {
    const id = Math.random().toString(36).substr(2, 9);
    const toast: ToastNotification = {
      ...notification,
      id,
      timestamp: new Date(),
    };

    this.notifications.push(toast);

    // Auto-remove after duration
    timer(notification.duration).subscribe(() => {
      this.removeNotification(id);
    });
  }

  removeNotification(id: string): void {
    this.notifications = this.notifications.filter((n) => n.id !== id);
  }

  getIcon(type: string): string {
    switch (type) {
      case 'success':
        return 'check_circle';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      default:
        return 'notifications';
    }
  }

  getTypeClass(type: string): string {
    return `toast-${type}`;
  }
}
