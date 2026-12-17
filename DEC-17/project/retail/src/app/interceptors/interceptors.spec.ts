import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { errorInterceptor } from './error.interceptor';
import { headersInterceptor } from './headers.interceptor';
import { performanceInterceptor } from './performance.interceptor';

describe('HTTP interceptors', () => {
  let http: HttpClient;
  let requests: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([headersInterceptor, performanceInterceptor, errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    requests = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    requests.verify();
    vi.restoreAllMocks();
  });

  it('adds a JSON accept header and logs request timing', () => {
    const log = vi.spyOn(console, 'info').mockImplementation(() => {});
    http.get('/data/policies.json').subscribe();
    const request = requests.expectOne('/data/policies.json');
    expect(request.request.headers.get('Accept')).toBe('application/json');
    request.flush([]);
    expect(log.mock.calls.some((args) => String(args[0]).includes('Accept'))).toBe(true);
    expect(log.mock.calls.some((args) => String(args[0]).includes('ms'))).toBe(true);
  });

  it('preserves an existing accept header', () => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
    http.get('/data/policies.json', { headers: { Accept: 'text/plain' } }).subscribe();
    const request = requests.expectOne('/data/policies.json');
    expect(request.request.headers.get('Accept')).toBe('text/plain');
    request.flush('ok');
  });

  it('logs failed requests and passes errors to the caller', () => {
    const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const logInfo = vi.spyOn(console, 'info').mockImplementation(() => {});
    let received: HttpErrorResponse | undefined;
    http.get('/data/policies.json').subscribe({ error: (error: HttpErrorResponse) => { received = error; } });
    requests.expectOne('/data/policies.json').flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    expect(received?.status).toBe(503);
    expect(logError).toHaveBeenCalled();
    expect(logInfo.mock.calls.some((args) => String(args[0]).includes('ms'))).toBe(true);
  });
});
