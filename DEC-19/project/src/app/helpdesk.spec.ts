import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { PLATFORM_ID } from '@angular/core';
import { vi } from 'vitest';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';
import { TicketService } from './services/ticket.service';
import { errorInterceptor } from './interceptors/error.interceptor';

describe('IT Helpdesk Portal', () => {
  let storage: Storage;

  beforeEach(() => {
    const data = new Map<string, string>();
    storage = {
      get length() { return data.size; },
      clear: () => data.clear(),
      getItem: key => data.get(key) ?? null,
      key: index => [...data.keys()][index] ?? null,
      removeItem: key => { data.delete(key); },
      setItem: (key, value) => { data.set(key, value); }
    };
    vi.stubGlobal('localStorage', storage);
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(withInterceptors([errorInterceptor]))]
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('protects dashboard and admin routes and permits only admins', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard/tickets');
    expect(TestBed.inject(Router).url).toContain('/login');

    const auth = TestBed.inject(AuthService);
    auth.loginDemo('user');
    await harness.navigateByUrl('/admin');
    expect(TestBed.inject(Router).url).toBe('/access-denied');
    auth.loginDemo('admin');
    await harness.navigateByUrl('/admin');
    expect(harness.routeNativeElement?.textContent).toContain('Administration');
    auth.logout();
    await harness.navigateByUrl('/dashboard/summary');
    expect(TestBed.inject(Router).url).toContain('/login');
  });

  it('renders child routes, filtered tickets, details and summary', async () => {
    TestBed.inject(AuthService).loginDemo('user');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard/tickets?priority=High');
    expect(harness.routeNativeElement?.textContent).toContain('Laptop not working');
    expect(harness.routeNativeElement?.textContent).not.toContain('Password reset');
    await harness.navigateByUrl('/dashboard/tickets/101');
    expect(harness.routeNativeElement?.textContent).toContain('Laptop not working');
    await harness.navigateByUrl('/dashboard/tickets/102');
    expect(harness.routeNativeElement?.textContent).toContain('VPN connection failed');
    await harness.navigateByUrl('/dashboard/summary');
    expect(harness.routeNativeElement?.textContent).toContain('Total: 6');
    expect(harness.routeNativeElement?.textContent).toContain('Open: 2');
    expect(harness.routeNativeElement?.textContent).toContain('Resolved: 4');
    await harness.navigateByUrl('/dashboard/tickets/999');
    expect(TestBed.inject(Router).url).toBe('/dashboard/tickets');
  });

  it('only shows the summary link to admins', async () => {
    const auth = TestBed.inject(AuthService);
    auth.loginDemo('user');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard/tickets');
    expect(harness.routeNativeElement?.querySelector('a[href="/dashboard/summary"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('a[href="/dashboard/tickets"]')).not.toBeNull();

    auth.loginDemo('admin');
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('a[href="/dashboard/summary"]')).not.toBeNull();
  });

  it('rechecks authentication when navigating between dashboard children', async () => {
    const auth = TestBed.inject(AuthService);
    auth.loginDemo('user');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard/tickets');
    auth.logout();
    await harness.navigateByUrl('/dashboard/summary');
    expect(TestBed.inject(Router).url).toContain('/login');
  });

  it('checks hardcoded credentials and restores a demo session', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('admin', 'wrong')).toBe(false);
    expect(auth.session()).toBeNull();
    expect(auth.login('admin', 'admin123')).toBe(true);
    const restored = TestBed.runInInjectionContext(() => new AuthService());
    expect(restored.session()?.role).toBe('admin');
    auth.logout();
    expect(storage.getItem('helpdesk-session')).toBeNull();
    expect(auth.login('user', 'user123')).toBe(true);
    expect(auth.session()?.role).toBe('user');
  });

  it('persists tickets locally and restores them in a new service', () => {
    const tickets = TestBed.inject(TicketService);
    tickets.updateStatus(104, 'Resolved');
    expect(storage.getItem('helpdesk-tickets')).toContain('"status":"Resolved"');
    const restored = TestBed.runInInjectionContext(() => new TicketService());
    expect(restored.find(104)?.status).toBe('Resolved');
  });

  it('uses sample data without browser storage during server rendering', () => {
    vi.stubGlobal('localStorage', undefined);
    TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });
    expect(TestBed.inject(TicketService).tickets().length).toBe(6);
    expect(TestBed.inject(AuthService).session()).toBeNull();
  });
});
