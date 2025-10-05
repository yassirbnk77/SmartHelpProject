import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { Role } from './shared/enums/role.enum';

export const routes: Routes = [
  // Public routes
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then((m) => m.RegisterComponent),
  },

  // Client routes
  {
    path: 'client',
    canActivate: [authGuard, roleGuard([Role.CLIENT])],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/client/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'create-ticket',
        loadComponent: () =>
          import('./features/client/create-ticket/create-ticket').then(
            (m) => m.CreateTicketComponent
          ),
      },
      {
        path: 'tickets',
        loadComponent: () =>
          import('./features/client/ticket-list/ticket-list').then((m) => m.TicketListComponent),
      },
      {
        path: 'tickets/:id',
        loadComponent: () =>
          import('./features/client/ticket-details/ticket-details').then(
            (m) => m.TicketDetailsComponent
          ),
      },
      {
        path: 'chat',
        loadComponent: () => import('./features/client/chat/chat').then((m) => m.ChatComponent),
      },
    ],
  },

  // Agent routes
  {
    path: 'agent',
    canActivate: [authGuard, roleGuard([Role.AGENT, Role.ADMIN])],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/agent/dashboard/dashboard').then((m) => m.AgentDashboardComponent),
      },
      {
        path: 'tickets',
        loadComponent: () =>
          import('./features/agent/ticket-list/ticket-list').then(
            (m) => m.AgentTicketListComponent
          ),
      },
    ],
  },

  // Admin routes
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard([Role.ADMIN])],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard').then((m) => m.AdminDashboardComponent),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./features/admin/users/users').then((m) => m.AdminUsersComponent),
      },
      {
        path: 'tickets',
        loadComponent: () =>
          import('./features/admin/tickets/tickets').then((m) => m.AdminTicketsComponent),
      },
    ],
  },

  // Fallback route
  { path: '**', redirectTo: '/login' },
];
