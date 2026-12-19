import { HttpClient, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { errorInterceptor, LoginError } from './error-interceptor';
import { Auth } from './services/auth';

describe('errorInterceptor', () => {
  const logout = vi.fn();
  const navigate = vi.fn().mockResolvedValue(true);
  let http: HttpClient;
  let requests: HttpTestingController;

  beforeEach(() => {
    logout.mockClear();
    navigate.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: Auth, useValue: { logout } },
        { provide: Router, useValue: { navigate } }
      ]
    });
    http = TestBed.inject(HttpClient);
    requests = TestBed.inject(HttpTestingController);
  });

  afterEach(() => requests.verify());

  it.each([
    [400, 'Invalid username or password'],
    [401, 'Invalid username or password'],
    [500, 'Unable to log in. Please try again.']
  ])('maps login status %i to a message while preserving the original error', (status, message) => {
    let received: unknown;
    http.post('https://dummyjson.com/auth/login', {}).subscribe({
      error: error => { received = error; }
    });
    requests.expectOne('https://dummyjson.com/auth/login').flush(
      { message: 'Failure' }, { status, statusText: 'Error' }
    );

    expect(received).toBeInstanceOf(LoginError);
    expect((received as LoginError).message).toBe(message);
    expect((received as LoginError).originalError.status).toBe(status);
    expect(logout).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });

  it('logs out and redirects on an unauthorized profile request', () => {
    let received: unknown;
    http.get('https://dummyjson.com/auth/me').subscribe({
      error: error => { received = error; }
    });
    requests.expectOne('https://dummyjson.com/auth/me').flush(
      'Unauthorized', { status: 401, statusText: 'Unauthorized' }
    );

    expect(received).toBeInstanceOf(HttpErrorResponse);
    expect(logout).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledWith(['/login']);
  });

  it('leaves unrelated errors unchanged', () => {
    let received: unknown;
    http.get('/other').subscribe({ error: error => { received = error; } });
    requests.expectOne('/other').flush('Error', { status: 500, statusText: 'Error' });

    expect(received).toBeInstanceOf(HttpErrorResponse);
    expect(logout).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });
});
