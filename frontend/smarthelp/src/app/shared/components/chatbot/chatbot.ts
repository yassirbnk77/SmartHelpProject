import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { ChatService } from '../../../core/services/chat.service';
import { AuthService } from '../../../core/services/auth.service';
import { ChatMessage } from '../../models/chat.models';
import { MessageSender } from '../../enums/message-sender.enum';

@Component({
  selector: 'app-chatbot',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatChipsModule,
  ],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css',
})
export class ChatbotComponent implements OnInit, OnDestroy {
  @ViewChild('messagesContainer', { static: false }) messagesContainer!: ElementRef;

  messages: ChatMessage[] = [];
  newMessage = '';
  isLoading = false;
  isMinimized = false;
  isVisible = false;
  sessionId: string | null = null;
  isAuthenticated = false;
  showChatbot = false;

  constructor(
    private chatService: ChatService,
    private snackBar: MatSnackBar,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check authentication status
    this.authService.currentUser$.subscribe((user) => {
      this.isAuthenticated = !!user;
      this.showChatbot = this.isAuthenticated && !this.isAuthPage();
      console.log('Chatbot visibility:', {
        isAuthenticated: this.isAuthenticated,
        showChatbot: this.showChatbot,
        user,
      });
    });

    // Listen to route changes to update chatbot visibility
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.isAuthenticated = !!this.authService.getCurrentUser();
      this.showChatbot = this.isAuthenticated && !this.isAuthPage();
      console.log('Route changed - Chatbot visibility:', {
        isAuthenticated: this.isAuthenticated,
        showChatbot: this.showChatbot,
      });
    });

    // Only load chat history if authenticated
    if (this.isAuthenticated) {
      this.loadChatHistory();
      this.chatService.currentSessionId$.subscribe((sessionId: string | null) => {
        this.sessionId = sessionId;
      });
    }
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  loadChatHistory(): void {
    this.chatService.getChatHistory().subscribe({
      next: (messages: ChatMessage[]) => {
        this.messages = messages;
        this.scrollToBottom();
      },
      error: (error: any) => {
        console.error('Error loading chat history:', error);
      },
    });
  }

  sendMessage(): void {
    if (this.newMessage.trim() && !this.isLoading) {
      const userMessage: ChatMessage = {
        id: Date.now(),
        content: this.newMessage.trim(),
        sender: MessageSender.USER,
        sessionId: this.sessionId || '',
        timestamp: new Date().toISOString(),
      };

      this.messages.push(userMessage);
      this.newMessage = '';
      this.isLoading = true;
      this.scrollToBottom();

      this.chatService.sendMessage(userMessage.content).subscribe({
        next: (response: any) => {
          const aiMessage: ChatMessage = {
            id: Date.now() + 1,
            content: response.response,
            sender: MessageSender.AI,
            sessionId: response.sessionId,
            timestamp: new Date().toISOString(),
          };

          this.messages.push(aiMessage);
          this.isLoading = false;
          this.scrollToBottom();
        },
        error: (error: any) => {
          this.isLoading = false;
          this.snackBar.open("Erreur lors de l'envoi du message", 'Fermer', { duration: 3000 });
          console.error('Error sending message:', error);
        },
      });
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  toggleMinimize(): void {
    this.isMinimized = !this.isMinimized;
  }

  toggleVisibility(): void {
    this.isVisible = !this.isVisible;
    if (this.isVisible) {
      this.isMinimized = false;
    }
  }

  clearChat(): void {
    this.messages = [];
    this.chatService.startNewSession();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop =
          this.messagesContainer.nativeElement.scrollHeight;
      }
    }, 100);
  }

  getMessageClass(message: ChatMessage): string {
    return message.sender === MessageSender.USER ? 'user-message' : 'ai-message';
  }

  formatTimestamp(timestamp: string): string {
    return new Date(timestamp).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  private isAuthPage(): boolean {
    const currentUrl = this.router.url;
    return currentUrl === '/login' || currentUrl === '/register';
  }
}
