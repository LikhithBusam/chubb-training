import { HttpInterceptorFn } from '@angular/common/http';

export const headersInterceptor: HttpInterceptorFn = (request, next) => {
  if (request.headers.has('Accept')) {
    console.info('HTTP header: existing Accept header preserved');
    return next(request);
  }

  console.info('HTTP header: Accept = application/json');
  return next(request.clone({ setHeaders: { Accept: 'application/json' } }));
};
