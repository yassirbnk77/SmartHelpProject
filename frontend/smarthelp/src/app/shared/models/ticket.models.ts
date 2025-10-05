import { Priority } from '../enums/priority.enum';
import { TicketStatus } from '../enums/ticket-status.enum';

/**
 * Create ticket request model
 */
export interface CreateTicketRequest {
  title: string;
  description: string;
  priority: Priority;
}

/**
 * Update ticket request model
 */
export interface UpdateTicketRequest {
  title?: string;
  description?: string;
  status?: TicketStatus;
  priority?: Priority;
  assignedAgentId?: number;
}

/**
 * Ticket response model
 */
export interface TicketResponse {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: Priority;
  clientId: number;
  assignedAgentId?: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Ticket comment model
 */
export interface TicketComment {
  id: number;
  content: string;
  authorId: number;
  authorName?: string;
  ticketId: number;
  createdAt: string;
  timestamp?: string;
}

/**
 * Ticket attachment model
 */
export interface TicketAttachment {
  id: number;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  ticketId: number;
  uploadedBy: number;
  uploadedAt: string;
}
