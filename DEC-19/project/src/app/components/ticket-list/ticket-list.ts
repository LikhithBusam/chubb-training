import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-list',
  imports: [RouterLink],
  templateUrl: './ticket-list.html'
})
export class TicketList {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tickets = inject(TicketService);
  private readonly params = toSignal(this.route.queryParamMap, { initialValue: this.route.snapshot.queryParamMap });
  readonly priority = computed(() => this.params().get('priority') ?? 'All');
  readonly filteredTickets = computed(() => this.tickets.tickets().filter(
    ticket => this.priority() === 'All' || ticket.priority === this.priority()
  ));

  changePriority(event: Event): void {
    const priority = (event.target as HTMLSelectElement).value;
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { priority: priority === 'All' ? null : priority },
      queryParamsHandling: 'merge'
    });
  }
}
