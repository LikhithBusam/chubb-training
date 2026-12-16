import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const performaceInterceptor: HttpInterceptorFn = (req, next) => {
  // Record the time before sending the request.
  const startTime = Date.now();

  return next(req).pipe(
    tap(event => {
      // Only calculate the time when the complete response arrives.
      if (event instanceof HttpResponse) {
        const endTime = Date.now();
        const timeTaken = endTime - startTime;

        console.log(req.method + ' ' + req.urlWithParams + ' completed in ' + timeTaken + ' ms');
      }
    })
  );
};
