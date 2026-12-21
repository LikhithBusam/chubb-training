import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Discount } from './discount';

describe('Discount', () => {
  let service: Discount;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Discount);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns a 10 percent discount', () => {
    expect(service.getDiscountPercentage()).toBe(10);
  });
});
