import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const performanceInterceptor: HttpInterceptorFn = (request, next) => {
  const started = Date.now();
  return next(request).pipe(
    finalize(() => console.info(`HTTP timing: ${request.method} completed in ${Date.now() - started} ms`)),
  );
};
