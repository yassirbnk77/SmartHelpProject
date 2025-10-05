import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDividerModule } from '@angular/material/divider';
import { MatBadgeModule } from '@angular/material/badge';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { TicketResponse } from '../../../shared/models/ticket.models';
import { User } from '../../../shared/models/auth.models';
import { TicketStatus } from '../../../shared/enums/ticket-status.enum';
import { Priority } from '../../../shared/enums/priority.enum';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule,
    MatDividerModule,
    MatBadgeModule,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  tickets: TicketResponse[] = [];
  recentTickets: TicketResponse[] = [];
  isLoading = false;
  stats = {
    totalTickets: 0,
    openTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    closedTickets: 0,
    urgentTickets: 0,
  };

  displayedColumns: string[] = ['id', 'title', 'status', 'priority', 'createdAt', 'actions'];

  // Expose enums to template
  TicketStatus = TicketStatus;
  Priority = Priority;

  constructor(private ticketService: TicketService, private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadTickets();
  }

  loadTickets(): void {
    this.isLoading = true;
    this.ticketService.getMyTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.calculateStats();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        this.isLoading = false;
      },
    });
  }

  calculateStats(): void {
    this.stats.totalTickets = this.tickets.length;
    this.stats.openTickets = this.tickets.filter((t) => t.status === TicketStatus.OPEN).length;
    this.stats.inProgressTickets = this.tickets.filter(
      (t) => t.status === TicketStatus.IN_PROGRESS
    ).length;
    this.stats.resolvedTickets = this.tickets.filter(
      (t) => t.status === TicketStatus.RESOLVED
    ).length;
    this.stats.closedTickets = this.tickets.filter((t) => t.status === TicketStatus.CLOSED).length;
    this.stats.urgentTickets = this.tickets.filter((t) => t.priority === Priority.URGENT).length;

    // Get recent tickets (last 5)
    this.recentTickets = this.tickets
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }

  viewTicket(ticketId: number): void {
    // Navigation will be handled by routerLink in template
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  getTicketAge(dateString: string): string {
    const now = new Date();
    const ticketDate = new Date(dateString);
    const diffTime = Math.abs(now.getTime() - ticketDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Aujourd'hui";
    if (diffDays === 2) return 'Hier';
    if (diffDays < 7) return `Il y a ${diffDays} jours`;
    if (diffDays < 30) return `Il y a ${Math.ceil(diffDays / 7)} semaines`;
    return `Il y a ${Math.ceil(diffDays / 30)} mois`;
  }

  getStatusColor(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.OPEN:
        return 'warn';
      case TicketStatus.IN_PROGRESS:
        return 'accent';
      case TicketStatus.RESOLVED:
        return 'primary';
      case TicketStatus.CLOSED:
        return 'basic';
      default:
        return 'basic';
    }
  }

  getPriorityColor(priority: Priority): string {
    switch (priority) {
      case Priority.LOW:
        return 'basic';
      case Priority.MEDIUM:
        return 'accent';
      case Priority.HIGH:
        return 'warn';
      case Priority.URGENT:
        return 'warn';
      default:
        return 'basic';
    }
  }

  getStatusLabel(status: TicketStatus): string {
    switch (status) {
      case TicketStatus.OPEN:
        return 'Ouvert';
      case TicketStatus.IN_PROGRESS:
        return 'En cours';
      case TicketStatus.RESOLVED:
        return 'Résolu';
      case TicketStatus.CLOSED:
        return 'Fermé';
      default:
        return status;
    }
  }

  getPriorityLabel(priority: Priority): string {
    switch (priority) {
      case Priority.LOW:
        return 'Faible';
      case Priority.MEDIUM:
        return 'Moyenne';
      case Priority.HIGH:
        return 'Élevée';
      case Priority.URGENT:
        return 'Urgente';
      default:
        return priority;
    }
  }
}
