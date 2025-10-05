import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CreateTicketRequest,
  UpdateTicketRequest,
  TicketResponse,
  TicketComment,
  TicketAttachment,
} from '../../shared/models/ticket.models';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**
   * Get all tickets (admin/agent view)
   */
  getAllTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(`${this.API_URL}/tickets`);
  }

  /**
   * Get my tickets (current user)
   */
  getMyTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(`${this.API_URL}/tickets/my`);
  }

  /**
   * Get assigned tickets (agent view)
   */
  getAssignedTickets(): Observable<TicketResponse[]> {
    return this.http.get<TicketResponse[]>(`${this.API_URL}/tickets/assigned`);
  }

  /**
   * Get ticket by ID
   */
  getTicket(id: number): Observable<TicketResponse> {
    return this.http.get<TicketResponse>(`${this.API_URL}/tickets/${id}`);
  }

  /**
   * Create new ticket
   */
  createTicket(ticket: CreateTicketRequest): Observable<TicketResponse> {
    return this.http.post<TicketResponse>(`${this.API_URL}/tickets`, ticket);
  }

  /**
   * Update ticket
   */
  updateTicket(id: number, ticket: UpdateTicketRequest): Observable<TicketResponse> {
    return this.http.put<TicketResponse>(`${this.API_URL}/tickets/${id}`, ticket);
  }

  /**
   * Delete ticket (admin only)
   */
  deleteTicket(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/tickets/${id}`);
  }

  /**
   * Get ticket comments
   */
  getTicketComments(ticketId: number): Observable<TicketComment[]> {
    return this.http.get<TicketComment[]>(`${this.API_URL}/tickets/${ticketId}/comments`);
  }

  /**
   * Add comment to ticket
   */
  addComment(ticketId: number, content: string): Observable<TicketComment> {
    return this.http.post<TicketComment>(`${this.API_URL}/tickets/${ticketId}/comments`, {
      content,
    });
  }

  /**
   * Get ticket attachments
   */
  getTicketAttachments(ticketId: number): Observable<TicketAttachment[]> {
    return this.http.get<TicketAttachment[]>(`${this.API_URL}/tickets/${ticketId}/attachments`);
  }
}
