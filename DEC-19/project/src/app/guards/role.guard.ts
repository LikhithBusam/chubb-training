import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = () => {
  return inject(AuthService).session()?.role === 'admin'
    ? true
    : inject(Router).createUrlTree(['/access-denied']);
};
