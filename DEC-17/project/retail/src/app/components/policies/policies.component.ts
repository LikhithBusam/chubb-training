import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { PolicyLinkDirective } from '../../directives/policy-link.directive';
import { LoadState, Policy } from '../../models/policy.model';
import { CoverageSummaryPipe } from '../../pipes/coverage-summary.pipe';
import { PolicyService } from '../../services/policy.service';

@Component({
  selector: 'app-policies',
  imports: [AsyncPipe, RouterLink, PolicyLinkDirective, CoverageSummaryPipe],
  templateUrl: './policies.component.html',
})
export class PoliciesComponent {
  protected readonly state$ = inject(PolicyService).getPolicies().pipe(
    map((data): LoadState<Policy[]> => ({ status: 'success', data })),
    catchError(() => of<LoadState<Policy[]>>({ status: 'error' })),
    startWith<LoadState<Policy[]>>({ status: 'loading' }),
  );
}
