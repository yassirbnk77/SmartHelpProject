import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { ChatService } from '../../../core/services/chat.service';
import { ChatMessage } from '../../../shared/models/chat.models';
import { MessageSender } from '../../../shared/enums/message-sender.enum';

@Component({
  selector: 'app-chat',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatChipsModule,
    MatDividerModule,
    MatExpansionModule,
  ],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class ChatComponent implements OnInit, OnDestroy {
  @ViewChild('messagesContainer', { static: false }) messagesContainer!: ElementRef;

  messages: ChatMessage[] = [];
  newMessage = '';
  isLoading = false;
  sessionId: string | null = null;
  isExpanded = false;
  chatHistory: ChatMessage[] = [];

  constructor(private chatService: ChatService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadChatHistory();
    this.chatService.currentSessionId$.subscribe((sessionId: string | null) => {
      this.sessionId = sessionId;
    });
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  loadChatHistory(): void {
    this.chatService.getChatHistory().subscribe({
      next: (messages: ChatMessage[]) => {
        this.messages = messages;
        this.chatHistory = messages;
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

  toggleExpanded(): void {
    this.isExpanded = !this.isExpanded;
  }

  clearChat(): void {
    this.messages = [];
    this.chatService.startNewSession();
    this.snackBar.open('Conversation effacée', 'Fermer', { duration: 2000 });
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

  getQuickActions(): string[] {
    return [
      'Comment créer un ticket ?',
      'Comment suivre mon ticket ?',
      'Quels sont les délais de résolution ?',
      'Comment contacter un agent ?',
    ];
  }

  sendQuickAction(action: string): void {
    this.newMessage = action;
    this.sendMessage();
  }

  // Expose enum to template
  MessageSender = MessageSender;
}
