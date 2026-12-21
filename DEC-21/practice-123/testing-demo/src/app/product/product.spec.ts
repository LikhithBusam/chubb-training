import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Discount } from '../discount';
import { Product } from './product';

describe('Product Component', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  const mockDiscountService = {
    getDiscountPercentage: vi.fn(),
  };

  beforeEach(() => {
    mockDiscountService.getDiscountPercentage.mockReset();

    TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        {
          provide: Discount,
          useValue: mockDiscountService,
        },
      ],
    });

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
  });

  it('should calculate the final price with a 10% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);
    component.calculateFinalPrice();

    expect(component.finalPrice()).toBe(1800);
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledOnce();
  });

  it('should calculate the final price with a 25% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(25);
    component.calculateFinalPrice();

    expect(component.finalPrice()).toBe(1500);
  });

  it('should calculate the final price with a 0% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(0);
    component.calculateFinalPrice();

    expect(component.finalPrice()).toBe(2000);
  });

  it('should calculate the final price with a 50% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(50);
    component.calculateFinalPrice();

    expect(component.finalPrice()).toBe(1000);
  });

  it('should calculate the final price with a 100% discount', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(100);
    component.calculateFinalPrice();

    expect(component.finalPrice()).toBe(0);
  });

  it('should display the final price when the button is clicked', () => {
    mockDiscountService.getDiscountPercentage.mockReturnValue(10);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('₹1,800');
    expect(mockDiscountService.getDiscountPercentage).toHaveBeenCalledOnce();
  });
});
