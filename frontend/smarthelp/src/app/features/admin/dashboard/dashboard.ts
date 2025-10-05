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
import { AdminService } from '../../../core/services/admin.service';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../shared/models/auth.models';
import { TicketResponse } from '../../../shared/models/ticket.models';
import { TicketStatus } from '../../../shared/enums/ticket-status.enum';
import { Priority } from '../../../shared/enums/priority.enum';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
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
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class AdminDashboardComponent implements OnInit {
  currentUser: User | null = null;
  tickets: TicketResponse[] = [];
  users: any[] = [];
  isLoading = false;
  stats = {
    totalTickets: 0,
    openTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    closedTickets: 0,
    totalUsers: 0,
    activeUsers: 0,
    urgentTickets: 0,
    averageResolutionTime: 0,
  };

  displayedColumns: string[] = [
    'id',
    'title',
    'status',
    'priority',
    'clientId',
    'assignedAgentId',
    'createdAt',
  ];

  constructor(
    private adminService: AdminService,
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    // Load tickets
    this.ticketService.getAllTickets().subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.calculateTicketStats();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading tickets:', error);
        this.isLoading = false;
      },
    });

    // Load users
    this.adminService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.calculateUserStats();
      },
      error: (error) => {
        console.error('Error loading users:', error);
      },
    });

    // Load dashboard stats
    this.adminService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = { ...this.stats, ...stats };
      },
      error: (error) => {
        console.error('Error loading dashboard stats:', error);
      },
    });
  }

  calculateTicketStats(): void {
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
  }

  calculateUserStats(): void {
    this.stats.totalUsers = this.users.length;
    this.stats.activeUsers = this.users.filter((u) => u.enabled).length;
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

  getRecentTickets(): TicketResponse[] {
    return this.tickets
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }
}
