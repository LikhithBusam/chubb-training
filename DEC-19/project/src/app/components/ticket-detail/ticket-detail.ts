import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-detail',
  imports: [RouterLink],
  templateUrl: './ticket-detail.html'
})
export class TicketDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(TicketService);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  readonly ticket = computed(() => this.service.find(Number(this.params().get('id'))));

  updateStatus(event: Event): void {
    const status = (event.target as HTMLSelectElement).value;
    const ticket = this.ticket();
    if (ticket && (status === 'Open' || status === 'Resolved')) {
      this.service.updateStatus(ticket.id, status);
    }
  }
}
