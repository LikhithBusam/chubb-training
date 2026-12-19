import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Auth } from './services/auth';

export class LoginError extends Error {
  constructor(message: string, readonly originalError: HttpErrorResponse) {
    super(message);
  }
}

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const auth = inject(Auth);
  const router = inject(Router);

  return next(req).pipe(

    catchError(error => {

      if (error instanceof HttpErrorResponse &&
          req.method === 'POST' &&
          req.url === 'https://dummyjson.com/auth/login') {
        const message = error.status === 400 || error.status === 401
          ? 'Invalid username or password'
          : 'Unable to log in. Please try again.';
        return throwError(() => new LoginError(message, error));
      }

      if (error.status === 401 &&
          req.url === 'https://dummyjson.com/auth/me') {

        console.log('Authentication failed');

        auth.logout();

        router.navigate(['/login']);

      }

      return throwError(() => error);

    })

  );

};