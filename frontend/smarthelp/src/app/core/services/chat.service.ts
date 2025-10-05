import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import {
  ChatMessageRequest,
  ChatMessageResponse,
  ChatMessage,
  ChatConversation,
} from '../../shared/models/chat.models';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly API_URL = 'http://localhost:8080/api';
  private currentSessionId = new BehaviorSubject<string | null>(null);
  public currentSessionId$ = this.currentSessionId.asObservable();

  constructor(private http: HttpClient) {
    this.initializeSession();
  }

  /**
   * Send message to AI chatbot
   */
  sendMessage(message: string): Observable<ChatMessageResponse> {
    const request: ChatMessageRequest = {
      message,
      sessionId: this.currentSessionId.value || undefined,
    };

    return this.http.post<ChatMessageResponse>(`${this.API_URL}/chat/message`, request).pipe(
      tap((response) => {
        this.currentSessionId.next(response.sessionId);
      })
    );
  }

  /**
   * Get chat history for current session
   */
  getChatHistory(): Observable<ChatMessage[]> {
    const sessionId = this.currentSessionId.value;
    if (!sessionId) {
      return new Observable((observer) => observer.next([]));
    }
    return this.http.get<ChatMessage[]>(`${this.API_URL}/chat/history/${sessionId}`);
  }

  /**
   * Get chat history for specific session
   */
  getChatHistoryBySession(sessionId: string): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.API_URL}/chat/history/${sessionId}`);
  }

  /**
   * Get current session ID
   */
  getCurrentSessionId(): string | null {
    return this.currentSessionId.value;
  }

  /**
   * Start new chat session
   */
  startNewSession(): void {
    this.currentSessionId.next(null);
  }

  /**
   * Initialize session on service creation
   */
  private initializeSession(): void {
    // Generate a new session ID or load from localStorage
    const savedSessionId = localStorage.getItem('chatSessionId');
    if (savedSessionId) {
      this.currentSessionId.next(savedSessionId);
    } else {
      this.currentSessionId.next(null);
    }

    // Save session ID to localStorage when it changes
    this.currentSessionId$.subscribe((sessionId) => {
      if (sessionId) {
        localStorage.setItem('chatSessionId', sessionId);
      } else {
        localStorage.removeItem('chatSessionId');
      }
    });
  }
}
