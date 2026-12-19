import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Auth } from './auth';

describe('Auth', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('does not access browser storage on the server', () => {
    vi.stubGlobal('localStorage', undefined);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: PLATFORM_ID, useValue: 'server' }]
    });

    const service = TestBed.inject(Auth);
    expect(service.isLoggedIn()).toBe(false);
    expect(service.role()).toBe('');

    service.login('user', 'password').subscribe();
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login').flush({
      accessToken: 'server-token', username: 'user', firstName: 'User'
    });
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/me').flush({
      username: 'user', firstName: 'User', role: 'admin'
    });
    expect(service.isLoggedIn()).toBe(true);
    expect(service.role()).toBe('admin');
    service.logout();
    expect(service.isLoggedIn()).toBe(false);
    expect(service.role()).toBe('');
  });

  it('restores, saves and removes the browser token and role', () => {
    const storage = {
      getItem: vi.fn((key: string) => key === 'accessToken' ? 'saved-token' : 'saved-role'),
      setItem: vi.fn(),
      removeItem: vi.fn()
    };
    vi.stubGlobal('localStorage', storage);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: PLATFORM_ID, useValue: 'browser' }]
    });

    const service = TestBed.inject(Auth);
    expect(service.token()).toBe('saved-token');
    expect(service.role()).toBe('saved-role');
    expect(service.isLoggedIn()).toBe(true);

    service.login('user', 'password').subscribe();
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login').flush({
      accessToken: 'new-token', username: 'user', firstName: 'User'
    });
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/me').flush({
      username: 'user', firstName: 'User', role: 'admin'
    });
    expect(storage.setItem).toHaveBeenCalledWith('accessToken', 'new-token');
    expect(storage.setItem).toHaveBeenCalledWith('role', 'admin');
    expect(service.token()).toBe('new-token');
    expect(service.role()).toBe('admin');

    service.logout();
    expect(storage.removeItem).toHaveBeenCalledWith('accessToken');
    expect(storage.removeItem).toHaveBeenCalledWith('role');
    expect(service.isLoggedIn()).toBe(false);
    expect(service.role()).toBe('');
  });
});
