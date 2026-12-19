import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('Learning Portal routing', () => {
  beforeEach(() => {
    localStorage.removeItem('accessToken');
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    localStorage.removeItem('accessToken');
  });

  it('displays the catalog and filters it when the query parameter changes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/courses');
    expect(harness.routeNativeElement?.textContent).toContain('Angular Fundamentals');
    expect(harness.routeNativeElement?.textContent).toContain('MongoDB');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr').length).toBe(6);

    await harness.navigateByUrl('/courses?category=Cloud');
    expect(harness.routeNativeElement?.textContent).toContain('Selected category: Cloud');
    expect(harness.routeNativeElement?.textContent).toContain('Azure Fundamentals');
    expect(harness.routeNativeElement?.textContent).not.toContain('Angular Fundamentals');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr').length).toBe(2);

    await harness.navigateByUrl('/courses?category=Development');
    expect(harness.routeNativeElement?.textContent).toContain('Python Programming');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr').length).toBe(2);

    await harness.navigateByUrl('/courses?category=Database');
    expect(harness.routeNativeElement?.textContent).toContain('SQL Fundamentals');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr').length).toBe(2);

    await harness.navigateByUrl('/courses?category=Unknown');
    expect(harness.routeNativeElement?.textContent).toContain('No courses found');
  });

  it('resolves a course in a nested detail route and handles an unknown course', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/courses/101');
    expect(harness.routeNativeElement?.textContent).toContain('Angular Fundamentals');
    expect(harness.routeNativeElement?.textContent).toContain('40 hours');

    await harness.navigateByUrl('/courses/102');
    expect(harness.routeNativeElement?.textContent).toContain('Azure Fundamentals');
    expect(harness.routeNativeElement?.textContent).not.toContain('Angular Fundamentals');

    await harness.navigateByUrl('/courses/999');
    expect(harness.routeNativeElement?.textContent).toContain('Course not found');
  });

  it('displays the dashboard profile by default and switches to progress', async () => {
    localStorage.setItem('accessToken', 'test-token');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toBe('/dashboard/profile');
    expect(harness.routeNativeElement?.textContent).toContain('My Dashboard');
    expect(harness.routeNativeElement?.textContent).toContain('Emily Johnson');
    expect(harness.routeNativeElement?.textContent).toContain('emilys');
    expect(harness.routeNativeElement?.textContent).toContain('emily.johnson@x.dummyjson.com');

    const progressLink = Array.from(harness.routeNativeElement!.querySelectorAll('a'))
      .find(link => link.textContent?.trim() === 'Progress');
    expect(progressLink).toBeTruthy();
    progressLink!.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/dashboard/progress');
    expect(harness.routeNativeElement?.textContent).toContain('No course progress available.');
    expect(harness.routeNativeElement?.textContent).not.toContain('Emily Johnson');
  });

  it('redirects guests away from dashboard child routes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard/profile');
    expect(TestBed.inject(Router).url).toBe('/login');
    await harness.navigateByUrl('/dashboard/progress');
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('redirects guests to login and opens the dashboard after a valid login', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    expect(TestBed.inject(Router).url).toContain('/login');

    const username = harness.routeNativeElement?.querySelector<HTMLInputElement>('#username');
    const password = harness.routeNativeElement?.querySelector<HTMLInputElement>('#password');
    expect(username).toBeTruthy();
    expect(password).toBeTruthy();
    username!.value = 'emilys';
    password!.value = 'wrong';
    harness.routeNativeElement?.querySelector<HTMLFormElement>('form')?.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login')
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Login failed.');
    expect(TestBed.inject(Router).url).toContain('/login');

    password!.value = 'correct-password';
    harness.routeNativeElement?.querySelector<HTMLFormElement>('form')?.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    TestBed.inject(HttpTestingController).expectOne('https://dummyjson.com/auth/login')
      .flush({ accessToken: 'test-token', username: 'emilys', firstName: 'Emily' });
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/dashboard/profile');
    expect(harness.routeNativeElement?.textContent).toContain('Dashboard');
  });
});
