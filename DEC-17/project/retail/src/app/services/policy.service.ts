import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { Policy } from '../models/policy.model';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private readonly http = inject(HttpClient);

  getPolicies() {
    return this.http.get<Policy[]>('/data/policies.json', { transferCache: false });
  }

  getPolicy(id: string) {
    return this.getPolicies().pipe(map((policies) => policies.find((policy) => policy.id === id)));
  }
}
