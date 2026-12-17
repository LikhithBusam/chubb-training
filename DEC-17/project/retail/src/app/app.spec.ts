import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('Insurance website routes', () => {
  const policies = [
    { id: 'home', name: 'Home Insurance', category: 'Home', description: 'Home cover', details: 'Home details', coverage: ['Belongings'] },
    { id: 'auto', name: 'Auto Insurance', category: 'Auto', description: 'Auto cover', details: 'Auto details', coverage: ['Vehicle'] },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('redirects the empty URL to the home page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/home');
    expect(harness.routeNativeElement?.textContent).toContain('Insurance for the life you live');
  });

  it('lists policies and shows the selected policy', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/policies');
    expect(harness.routeNativeElement?.textContent).toContain('Loading policies');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json').flush(policies);
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Home Insurance');

    await harness.navigateByUrl('/policy-details/home');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json').flush(policies);
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Home Insurance');
    expect(harness.routeNativeElement?.textContent).toContain('What this policy covers');

    await harness.navigateByUrl('/policy-details/auto');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json').flush(policies);
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Auto Insurance');
  });

  it('shows a helpful message for an unknown policy', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/policy-details/unknown');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json').flush(policies);
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Policy not found');
  });

  it('distinguishes a request failure from a missing policy', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/policy-details/home');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json')
      .flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Policy could not be loaded');
    expect(harness.routeNativeElement?.textContent).not.toContain('Policy not found');

    await harness.navigateByUrl('/policies');
    TestBed.inject(HttpTestingController).expectOne('/data/policies.json')
      .flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Policies could not be loaded');
  });

  it('shows company information and handles invalid routes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/about');
    expect(harness.routeNativeElement?.textContent).toContain('About this demo');
    await harness.navigateByUrl('/not-a-page');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
});
