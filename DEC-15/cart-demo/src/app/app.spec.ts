import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the shopping portal', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Shopping Portal');
  });

  it('keeps the cart count when the cart is hidden and shown again', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const buttons = page.querySelectorAll('button');

    buttons[0].click();
    await fixture.whenStable();
    expect(page.querySelector('app-cart')?.textContent).toContain('Cart Count: 1');

    buttons[2].click();
    await fixture.whenStable();
    expect(page.querySelector('app-cart')).toBeNull();

    buttons[0].click();
    buttons[2].click();
    await fixture.whenStable();
    expect(page.querySelector('app-cart')?.textContent).toContain('Cart Count: 2');

    buttons[1].click();
    await fixture.whenStable();
    expect(page.querySelector('app-cart')?.textContent).toContain('Cart Count: 1');
  });
});
