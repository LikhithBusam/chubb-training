import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { appConfig } from './app.config';

describe('performaceInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()]
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    vi.restoreAllMocks();
  });

  it('logs the method, URL, and elapsed time when the response arrives', () => {
    const clock = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    let response: unknown;

    http.get('/users?limit=1').subscribe(data => response = data);
    const request = httpTesting.expectOne('/users?limit=1');
    expect(log).not.toHaveBeenCalledWith('GET /users?limit=1 completed in 250 ms');
    clock.mockReturnValue(1250);
    request.flush([{ id: 1 }]);

    expect(log).toHaveBeenCalledWith('GET /users?limit=1 completed in 250 ms');
    expect(response).toEqual([{ id: 1 }]);
  });

  it('does not swallow HTTP errors or report them as successful responses', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    let error: HttpErrorResponse | undefined;

    http.post('/users', { name: 'Test' }).subscribe({
      error: (result: HttpErrorResponse) => error = result
    });
    httpTesting.expectOne('/users').flush('Server error', {
      status: 500,
      statusText: 'Server Error'
    });

    expect(error?.status).toBe(500);
    expect(log).not.toHaveBeenCalledWith(
      expect.stringMatching(/^POST \/users completed in /)
    );
  });
});
