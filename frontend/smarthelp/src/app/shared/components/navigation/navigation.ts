import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../../core/services/auth.service';
import { User, Role } from '../../models/auth.models';

@Component({
  selector: 'app-navigation',
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatBadgeModule,
    MatDividerModule,
  ],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class NavigationComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  isSidenavOpen = false;
  notifications = 0;

  // Expose enum to template
  Role = Role;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  toggleSidenav(): void {
    this.isSidenavOpen = !this.isSidenavOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getNavigationItems(): any[] {
    if (!this.currentUser) return [];

    const baseItems = [
      {
        label: 'Tableau de bord',
        icon: 'dashboard',
        route: `/${this.currentUser.role.toLowerCase()}`,
      },
    ];

    switch (this.currentUser.role) {
      case Role.CLIENT:
        return [
          ...baseItems,
          { label: 'Mes tickets', icon: 'assignment', route: '/client/tickets' },
          { label: 'Créer un ticket', icon: 'add', route: '/client/create-ticket' },
          { label: 'Chat IA', icon: 'chat', route: '/client/chat' },
        ];
      case Role.AGENT:
        return [
          ...baseItems,
          { label: 'Tickets assignés', icon: 'assignment_ind', route: '/agent/tickets' },
          { label: 'Tous les tickets', icon: 'list', route: '/agent/tickets' },
        ];
      case Role.ADMIN:
        return [
          ...baseItems,
          { label: 'Utilisateurs', icon: 'people', route: '/admin/users' },
          { label: 'Tous les tickets', icon: 'list', route: '/admin/tickets' },
          { label: 'Statistiques', icon: 'analytics', route: '/admin' },
        ];
      default:
        return baseItems;
    }
  }

  getUserInitials(): string {
    if (!this.currentUser) return '';
    return `${this.currentUser.firstName.charAt(0)}${this.currentUser.lastName.charAt(
      0
    )}`.toUpperCase();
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
}
