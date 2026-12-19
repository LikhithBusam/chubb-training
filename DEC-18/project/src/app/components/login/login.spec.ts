import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { Login } from './login';

describe('Login', () => {
  const navigate = vi.fn().mockResolvedValue(true);

  beforeEach(() => {
    localStorage.removeItem('accessToken');
    navigate.mockClear();
    TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: { navigate } },
      ],
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    localStorage.removeItem('accessToken');
  });

  it('navigates only after the login request succeeds', () => {
    const component = TestBed.createComponent(Login).componentInstance;
    component.login('emilys', 'password');

    const request = TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login');
    expect(request.request.body).toEqual({ username: 'emilys', password: 'password' });
    expect(navigate).not.toHaveBeenCalled();
    request.flush({ accessToken: 'test-token', username: 'emilys', firstName: 'Emily' });

    expect(localStorage.getItem('accessToken')).toBe('test-token');
    expect(navigate).toHaveBeenCalledWith(['/dashboard/profile']);
  });

  it('shows an error and stays on login when the request fails', () => {
    const component = TestBed.createComponent(Login).componentInstance;
    component.login('emilys', 'wrong');
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login')
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(component.errorMessage()).toBe('Login failed. Please check your credentials and try again.');
    expect(navigate).not.toHaveBeenCalled();
  });
});
