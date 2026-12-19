import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { errorInterceptor } from '../../error-interceptor';
import { Auth } from '../../services/auth';
import { Login } from './login';

describe('Login', () => {
  let fixture: ComponentFixture<Login>;
  let http: HttpTestingController;
  const navigate = vi.fn().mockResolvedValue(true);

  beforeEach(async () => {
    navigate.mockClear();
    vi.stubGlobal('localStorage', {
      getItem: vi.fn().mockReturnValue(null),
      setItem: vi.fn(),
      removeItem: vi.fn()
    });

    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
        { provide: Router, useValue: { navigate } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
    vi.unstubAllGlobals();
  });

  function clickLogin() {
    const element = fixture.nativeElement as HTMLElement;
    const username = element.querySelector<HTMLInputElement>('input[type="text"]')!;
    const password = element.querySelector<HTMLInputElement>('input[type="password"]')!;
    username.value = 'user';
    password.value = 'password';
    element.querySelector<HTMLButtonElement>('button')!.click();
  }

  it('sends credentials and navigates only after successful login', () => {
    clickLogin();

    const request = http.expectOne('https://dummyjson.com/auth/login');
    expect(request.request.body).toEqual({ username: 'user', password: 'password' });
    expect(navigate).not.toHaveBeenCalled();

    request.flush({ accessToken: 'token', username: 'user', firstName: 'User' });
    expect(TestBed.inject(Auth).isLoggedIn()).toBe(true);
    expect(navigate).not.toHaveBeenCalled();
    http.expectOne('https://dummyjson.com/auth/me').flush({
      username: 'user', firstName: 'User', role: 'admin'
    });
    expect(navigate).toHaveBeenCalledWith(['/payroll']);
  });

  it('shows invalid credentials without navigating and clears the error on retry', () => {
    clickLogin();
    http.expectOne('https://dummyjson.com/auth/login').flush(
      { message: 'Invalid credentials' },
      { status: 400, statusText: 'Bad Request' }
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Invalid username or password');
    expect(navigate).not.toHaveBeenCalled();

    clickLogin();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Invalid username or password');
    http.expectOne('https://dummyjson.com/auth/login').flush({
      accessToken: 'token', username: 'user', firstName: 'User'
    });
    http.expectOne('https://dummyjson.com/auth/me').flush({
      username: 'user', firstName: 'User', role: 'admin'
    });
    expect(navigate).toHaveBeenCalledWith(['/payroll']);
  });

  it('shows a service error without navigating when the request fails', () => {
    clickLogin();
    http.expectOne('https://dummyjson.com/auth/login').flush(
      'Server error',
      { status: 500, statusText: 'Server Error' }
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Unable to log in. Please try again.');
    expect(navigate).not.toHaveBeenCalled();
  });
});
