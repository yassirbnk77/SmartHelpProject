import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarRef, SimpleSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
  action?: {
    label: string;
    callback: () => void;
  };
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor(private snackBar: MatSnackBar) {}

  /**
   * Show a success notification
   */
  success(
    message: string,
    title?: string,
    action?: { label: string; callback: () => void }
  ): MatSnackBarRef<SimpleSnackBar> {
    this.addNotification({
      id: this.generateId(),
      title: title || 'Succès',
      message,
      type: 'success',
      timestamp: new Date(),
      read: false,
      action,
    });

    return this.snackBar.open(message, action?.label || 'Fermer', {
      duration: 5000,
      panelClass: ['success-snackbar'],
    });
  }

  /**
   * Show an error notification
   */
  error(
    message: string,
    title?: string,
    action?: { label: string; callback: () => void }
  ): MatSnackBarRef<SimpleSnackBar> {
    this.addNotification({
      id: this.generateId(),
      title: title || 'Erreur',
      message,
      type: 'error',
      timestamp: new Date(),
      read: false,
      action,
    });

    return this.snackBar.open(message, action?.label || 'Fermer', {
      duration: 8000,
      panelClass: ['error-snackbar'],
    });
  }

  /**
   * Show a warning notification
   */
  warning(
    message: string,
    title?: string,
    action?: { label: string; callback: () => void }
  ): MatSnackBarRef<SimpleSnackBar> {
    this.addNotification({
      id: this.generateId(),
      title: title || 'Attention',
      message,
      type: 'warning',
      timestamp: new Date(),
      read: false,
      action,
    });

    return this.snackBar.open(message, action?.label || 'Fermer', {
      duration: 6000,
      panelClass: ['warning-snackbar'],
    });
  }

  /**
   * Show an info notification
   */
  info(
    message: string,
    title?: string,
    action?: { label: string; callback: () => void }
  ): MatSnackBarRef<SimpleSnackBar> {
    this.addNotification({
      id: this.generateId(),
      title: title || 'Information',
      message,
      type: 'info',
      timestamp: new Date(),
      read: false,
      action,
    });

    return this.snackBar.open(message, action?.label || 'Fermer', {
      duration: 4000,
      panelClass: ['info-snackbar'],
    });
  }

  /**
   * Add notification to the list
   */
  private addNotification(notification: Notification): void {
    const currentNotifications = this.notificationsSubject.value;
    this.notificationsSubject.next([notification, ...currentNotifications]);
  }

  /**
   * Mark notification as read
   */
  markAsRead(notificationId: string): void {
    const notifications = this.notificationsSubject.value.map((notification) =>
      notification.id === notificationId ? { ...notification, read: true } : notification
    );
    this.notificationsSubject.next(notifications);
  }

  /**
   * Mark all notifications as read
   */
  markAllAsRead(): void {
    const notifications = this.notificationsSubject.value.map((notification) => ({
      ...notification,
      read: true,
    }));
    this.notificationsSubject.next(notifications);
  }

  /**
   * Remove notification
   */
  removeNotification(notificationId: string): void {
    const notifications = this.notificationsSubject.value.filter(
      (notification) => notification.id !== notificationId
    );
    this.notificationsSubject.next(notifications);
  }

  /**
   * Clear all notifications
   */
  clearAll(): void {
    this.notificationsSubject.next([]);
  }

  /**
   * Get unread notifications count
   */
  getUnreadCount(): number {
    return this.notificationsSubject.value.filter((notification) => !notification.read).length;
  }

  /**
   * Get all notifications
   */
  getNotifications(): Notification[] {
    return this.notificationsSubject.value;
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
