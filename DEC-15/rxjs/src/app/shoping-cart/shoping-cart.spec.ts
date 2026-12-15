import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShopingCart } from './shoping-cart';

describe('ShopingCart', () => {
  let fixture: ComponentFixture<ShopingCart>;
  let page: HTMLElement;

  function click(selector: string) {
    const button = page.querySelector<HTMLButtonElement>(selector);
    expect(button).not.toBeNull();
    button!.click();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopingCart],
    }).compileComponents();

    fixture = TestBed.createComponent(ShopingCart);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('starts at zero and does not remove below zero', () => {
    const remove = page.querySelector<HTMLButtonElement>('.remove-button')!;
    expect(page.querySelector('.cart-count')?.textContent?.trim()).toBe('0');
    expect(remove.disabled).toBe(true);

    click('.add-button');
    click('.remove-button');
    expect(page.querySelector('.cart-count')?.textContent?.trim()).toBe('0');
    expect(remove.disabled).toBe(true);
  });

  it('immediately gives a late subscriber the current count and sends later updates to both', () => {
    click('.subscriber-1 button');
    click('.add-button');
    click('.subscriber-2 button');

    expect(page.querySelector('.subscriber-2 .subscriber-value')?.textContent?.trim()).toBe('1');
    click('.add-button');
    expect(page.querySelector('.subscriber-1 .subscriber-value')?.textContent?.trim()).toBe('2');
    expect(page.querySelector('.subscriber-2 .subscriber-value')?.textContent?.trim()).toBe('2');
    expect(page.querySelector('.console-output')?.textContent).toContain('Subscriber 2: 1');
    expect(page.querySelector('.console-output')?.textContent).toContain('Subscriber 1: 2');
    expect(page.querySelector('.console-output')?.textContent).toContain('Subscriber 2: 2');
  });

  it('stops updates after unsubscribing and receives the latest count on resubscription', () => {
    click('.subscriber-1 button');
    click('.subscriber-1 button');
    click('.add-button');
    expect(page.querySelector('.subscriber-1')?.textContent).toContain('Not subscribed');
    expect(page.querySelector('.subscriber-1 .subscriber-value')?.textContent?.trim()).toBe('-');
    expect(page.querySelector('.console-output')?.textContent).not.toContain('Subscriber 1: 1');

    click('.subscriber-1 button');
    expect(page.querySelector('.subscriber-1 .subscriber-value')?.textContent?.trim()).toBe('1');
    expect(page.querySelector('.console-output')?.textContent).toContain('Subscriber 1: 1');
  });
});
