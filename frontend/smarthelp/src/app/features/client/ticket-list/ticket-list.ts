import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { TicketService } from '../../../core/services/ticket.service';
import { TicketResponse } from '../../../shared/models/ticket.models';
import { TicketStatus } from '../../../shared/enums/ticket-status.enum';
import { Priority } from '../../../shared/enums/priority.enum';

@Component({
  selector: 'app-ticket-list',
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class TicketListComponent implements OnInit {
  tickets: TicketResponse[] = [];
  isLoading = false;

  constructor(
    private ticketService: TicketService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTickets();
  }

  loadTickets(): void {
    this.isLoading = true;
    this.ticketService.getMyTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        this.snackBar.open('Erreur lors du chargement des tickets', 'Fermer', { duration: 3000 });
        this.isLoading = false;
      },
    });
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

  viewTicket(ticketId: number): void {
    this.router.navigate(['/client/tickets', ticketId]);
  }
}
