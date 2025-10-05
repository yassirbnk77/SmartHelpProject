/**
 * Dashboard statistics model
 */
export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  closedTickets: number;
  totalUsers: number;
  totalAgents: number;
  totalClients: number;
  averageResolutionTime: number;
  ticketsByPriority: {
    [key: string]: number;
  };
  ticketsByStatus: {
    [key: string]: number;
  };
}

/**
 * File upload response model
 */
export interface FileUploadResponse {
  id: number;
  fileName: string;
  filePath: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
}
