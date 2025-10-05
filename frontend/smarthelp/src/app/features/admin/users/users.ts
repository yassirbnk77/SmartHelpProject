import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { AdminService } from '../../../core/services/admin.service';
import { UserResponse } from '../../../shared/models/auth.models';
import { Role } from '../../../shared/enums/role.enum';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatMenuModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatChipsModule,
  ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class AdminUsersComponent implements OnInit {
  users: UserResponse[] = [];
  filteredUsers: UserResponse[] = [];
  isLoading = false;
  searchTerm = '';
  roleFilter = '';

  displayedColumns: string[] = [
    'id',
    'username',
    'email',
    'firstName',
    'lastName',
    'role',
    'enabled',
    'createdAt',
    'actions',
  ];

  constructor(private adminService: AdminService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.adminService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.filteredUsers = users;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.snackBar.open('Erreur lors du chargement des utilisateurs', 'Fermer', {
          duration: 3000,
        });
        this.isLoading = false;
      },
    });
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter((user) => {
      const matchesSearch =
        !this.searchTerm ||
        user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesRole = !this.roleFilter || user.role === this.roleFilter;

      return matchesSearch && matchesRole;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onRoleFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.roleFilter = '';
    this.applyFilters();
  }

  getRoleLabel(role: Role): string {
    switch (role) {
      case Role.CLIENT:
        return 'Client';
      case Role.AGENT:
        return 'Agent';
      case Role.ADMIN:
        return 'Administrateur';
      default:
        return role;
    }
  }

  getRoleColor(role: Role): string {
    switch (role) {
      case Role.CLIENT:
        return 'primary';
      case Role.AGENT:
        return 'accent';
      case Role.ADMIN:
        return 'warn';
      default:
        return 'basic';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  editUser(user: UserResponse): void {
    // TODO: Implement user editing
    console.log('Edit user:', user);
    this.snackBar.open("Fonctionnalité d'édition à venir", 'Fermer', { duration: 3000 });
  }

  deleteUser(user: UserResponse): void {
    // TODO: Implement user deletion
    console.log('Delete user:', user);
    this.snackBar.open('Fonctionnalité de suppression à venir', 'Fermer', { duration: 3000 });
  }

  toggleUserStatus(user: UserResponse): void {
    // TODO: Implement user status toggle
    console.log('Toggle user status:', user);
    this.snackBar.open('Fonctionnalité de changement de statut à venir', 'Fermer', {
      duration: 3000,
    });
  }

  getRoleOptions(): { value: string; label: string }[] {
    return [
      { value: '', label: 'Tous les rôles' },
      { value: Role.CLIENT, label: 'Client' },
      { value: Role.AGENT, label: 'Agent' },
      { value: Role.ADMIN, label: 'Administrateur' },
    ];
  }
}
