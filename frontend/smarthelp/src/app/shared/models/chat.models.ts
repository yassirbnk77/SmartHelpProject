import { MessageSender } from '../enums/message-sender.enum';

/**
 * Chat message request model
 */
export interface ChatMessageRequest {
  message: string;
  sessionId?: string;
}

/**
 * Chat message response model
 */
export interface ChatMessageResponse {
  response: string;
  sessionId: string;
}

/**
 * Chat message model
 */
export interface ChatMessage {
  id: number;
  content: string;
  sender: MessageSender;
  sessionId: string;
  timestamp: string;
}

/**
 * Chat conversation model
 */
export interface ChatConversation {
  id: number;
  sessionId: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}
