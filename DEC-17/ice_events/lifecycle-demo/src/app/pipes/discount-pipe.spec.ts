import { DiscountPipe } from './discount-pipe';

describe('DiscountPipe', () => {
  it('applies the default 10% discount', () => {
    const pipe = new DiscountPipe();
    expect(pipe.transform(1000)).toBe(900);
  });

  it('applies the requested discount percentage', () => {
    const pipe = new DiscountPipe();
    expect(pipe.transform(5000, 20)).toBe(4000);
    expect(pipe.transform(2000, 15)).toBe(1700);
    expect(pipe.transform(8000, 25)).toBe(6000);
    expect(pipe.transform(1000, 0)).toBe(1000);
    expect(pipe.transform(1000, 100)).toBe(0);
  });
});
