import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { LoadState, Policy } from '../../models/policy.model';
import { PolicyService } from '../../services/policy.service';

@Component({
  selector: 'app-policy-details',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './policy-details.component.html',
})
export class PolicyDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly policyService = inject(PolicyService);
  protected readonly state$ = this.route.paramMap.pipe(
    switchMap((params) => this.policyService.getPolicy(params.get('id') ?? '').pipe(
      map((data): LoadState<Policy | undefined> => ({ status: 'success', data })),
      catchError(() => of<LoadState<Policy | undefined>>({ status: 'error' })),
      startWith<LoadState<Policy | undefined>>({ status: 'loading' }),
    )),
  );
}
