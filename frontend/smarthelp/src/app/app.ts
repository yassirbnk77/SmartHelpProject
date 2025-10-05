import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { ChatbotComponent } from './shared/components/chatbot/chatbot';
import { NavigationComponent } from './shared/components/navigation/navigation';
import { NotificationToastComponent } from './shared/components/notification-toast/notification-toast';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    ChatbotComponent,
    NavigationComponent,
    NotificationToastComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('smarthelp');

  constructor(private router: Router) {}

  isAuthPage(): boolean {
    const url = this.router.url;
    return url === '/login' || url === '/register';
  }
}
