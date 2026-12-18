import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { Home } from './components/home/home';
import { AuthService } from './services/auth.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([{ path: '', component: Home }])],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Learning Portal');
  });

  it('logs out and returns to the home page', async () => {
    const auth = TestBed.inject(AuthService);
    auth.login('admin', '1234');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    expect(button?.textContent).toContain('Logout');
    button?.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(auth.isLoggedIn()).toBe(false);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Not logged in');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Welcome to the Learning Portal.');
  });
});
