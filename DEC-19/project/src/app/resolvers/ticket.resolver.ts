import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Ticket } from '../models/ticket';
import { TicketService } from '../services/ticket.service';

export const ticketResolver: ResolveFn<Ticket | RedirectCommand> = route => {
  const ticket = inject(TicketService).find(Number(route.paramMap.get('id')));
  return ticket ?? new RedirectCommand(inject(Router).parseUrl('/dashboard/tickets'));
};
