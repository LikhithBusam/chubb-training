import { Component, computed, inject } from '@angular/core';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-summary',
  templateUrl: './ticket-summary.html'
})
export class TicketSummary {
  private readonly tickets = inject(TicketService).tickets;
  readonly total = computed(() => this.tickets().length);
  readonly open = computed(() => this.tickets().filter(ticket => ticket.status === 'Open').length);
  readonly resolved = computed(() => this.tickets().filter(ticket => ticket.status === 'Resolved').length);
}
