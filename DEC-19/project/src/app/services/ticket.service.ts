import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { Ticket, TicketStatus } from '../models/ticket';

const SAMPLE_TICKETS: Ticket[] = [
  { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved' },
  { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Resolved' },
  { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved' },
  { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open' },
  { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved' },
  { id: 106, issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open' }
];

function isTicket(value: unknown): value is Ticket {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item['id'] === 'number' && typeof item['issue'] === 'string' &&
    typeof item['department'] === 'string' &&
    (item['priority'] === 'High' || item['priority'] === 'Medium' || item['priority'] === 'Low') &&
    (item['status'] === 'Open' || item['status'] === 'Resolved');
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly ticketState = signal<Ticket[]>(this.loadTickets());
  readonly tickets = this.ticketState.asReadonly();

  private loadTickets(): Ticket[] {
    if (!this.isBrowser) return SAMPLE_TICKETS.map(ticket => ({ ...ticket }));
    const saved = localStorage.getItem('helpdesk-tickets');
    if (saved === null) {
      localStorage.setItem('helpdesk-tickets', JSON.stringify(SAMPLE_TICKETS));
      return SAMPLE_TICKETS.map(ticket => ({ ...ticket }));
    }
    const tickets: unknown = JSON.parse(saved);
    if (!Array.isArray(tickets) || !tickets.every(isTicket)) {
      throw new Error('Invalid saved tickets. Clear helpdesk-tickets from local storage.');
    }
    return tickets;
  }

  find(id: number): Ticket | undefined {
    return this.tickets().find(ticket => ticket.id === id);
  }

  updateStatus(id: number, status: TicketStatus): void {
    if (!this.find(id)) throw new Error(`Ticket ${id} not found.`);
    const updated = this.tickets().map(ticket => ticket.id === id ? { ...ticket, status } : ticket);
    if (this.isBrowser) localStorage.setItem('helpdesk-tickets', JSON.stringify(updated));
    this.ticketState.set(updated);
  }
}
