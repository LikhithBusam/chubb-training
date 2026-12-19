import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { TicketList } from './components/ticket-list/ticket-list';
import { TicketDetail } from './components/ticket-detail/ticket-detail';
import { TicketSummary } from './components/ticket-summary/ticket-summary';
import { Admin } from './components/admin/admin';
import { AccessDenied } from './components/access-denied/access-denied';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { ticketResolver } from './resolvers/ticket.resolver';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tickets' },
      { path: 'tickets', component: TicketList },
      { path: 'tickets/:id', component: TicketDetail, resolve: { ticket: ticketResolver } },
      { path: 'summary', component: TicketSummary }
    ]
  },
  { path: 'admin', component: Admin, canActivate: [authGuard, roleGuard] },
  { path: 'access-denied', component: AccessDenied },
  { path: '**', redirectTo: '' }
];
