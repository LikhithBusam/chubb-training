import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        console.error(`HTTP error: ${request.method} failed with status ${error.status}`);
      } else {
        console.error(`HTTP error: ${request.method} failed`, error);
      }
      return throwError(() => error);
    }),
  );
