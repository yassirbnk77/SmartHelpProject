import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { TicketResponse } from '../../../shared/models/ticket.models';
import { User } from '../../../shared/models/auth.models';
import { TicketStatus } from '../../../shared/enums/ticket-status.enum';
import { Priority } from '../../../shared/enums/priority.enum';

@Component({
  selector: 'app-agent-ticket-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatMenuModule,
    MatSnackBarModule,
  ],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class AgentTicketListComponent implements OnInit {
  currentUser: User | null = null;
  tickets: TicketResponse[] = [];
  filteredTickets: TicketResponse[] = [];
  isLoading = false;
  searchTerm = '';
  statusFilter = '';
  priorityFilter = '';

  // Expose enums to template
  TicketStatus = TicketStatus;
  Priority = Priority;

  displayedColumns: string[] = [
    'id',
    'title',
    'status',
    'priority',
    'clientId',
    'assignedAgentId',
    'createdAt',
    'actions',
  ];

  constructor(
    private ticketService: TicketService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadTickets();
  }

  loadTickets(): void {
    this.isLoading = true;
    this.ticketService.getAllTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.filteredTickets = tickets;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        this.snackBar.open('Erreur lors du chargement des tickets', 'Fermer', { duration: 3000 });
        this.isLoading = false;
      },
    });
  }

  applyFilters(): void {
    this.filteredTickets = this.tickets.filter((ticket) => {
      const matchesSearch =
        !this.searchTerm ||
        ticket.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        ticket.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus = !this.statusFilter || ticket.status === this.statusFilter;
      const matchesPriority = !this.priorityFilter || ticket.priority === this.priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatusFilterChange(): void {
    this.applyFilters();
  }

  onPriorityFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.priorityFilter = '';
    this.applyFilters();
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

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  viewTicket(ticketId: number): void {
    this.router.navigate(['/agent/tickets', ticketId]);
  }

  assignTicket(ticketId: number): void {
    // TODO: Implement ticket assignment
    console.log('Assign ticket:', ticketId);
    this.snackBar.open("Fonctionnalité d'assignation à venir", 'Fermer', { duration: 3000 });
  }

  updateTicketStatus(ticketId: number, status: TicketStatus): void {
    // TODO: Implement status update
    console.log('Update ticket status:', ticketId, status);
    this.snackBar.open('Fonctionnalité de mise à jour à venir', 'Fermer', { duration: 3000 });
  }

  getStatusOptions(): { value: string; label: string }[] {
    return [
      { value: '', label: 'Tous les statuts' },
      { value: TicketStatus.OPEN, label: 'Ouvert' },
      { value: TicketStatus.IN_PROGRESS, label: 'En cours' },
      { value: TicketStatus.RESOLVED, label: 'Résolu' },
      { value: TicketStatus.CLOSED, label: 'Fermé' },
    ];
  }

  getPriorityOptions(): { value: string; label: string }[] {
    return [
      { value: '', label: 'Toutes les priorités' },
      { value: Priority.LOW, label: 'Faible' },
      { value: Priority.MEDIUM, label: 'Moyenne' },
      { value: Priority.HIGH, label: 'Élevée' },
      { value: Priority.URGENT, label: 'Urgente' },
    ];
  }
}
