import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { LibraryManagement } from './library-management';

describe('LibraryManagement', () => {
  let service: LibraryManagement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LibraryManagement);
  });

  it('starts with 50 available books', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('adds books to the available count', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  it('reduces the available count when books are borrowed', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('rejects borrowing more books than are available', () => {
    expect(() => service.borrowBooks(60)).toThrow();
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('increases the available count when books are returned', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('reports whether the requested books are available', () => {
    expect(service.isAvailable(20)).toBe(true);
    expect(service.isAvailable(50)).toBe(true);
    expect(service.isAvailable(100)).toBe(false);
  });

  it('allows borrowing all available books', () => {
    service.borrowBooks(50);
    expect(service.getAvailableBooks()).toBe(0);
    expect(service.isAvailable(1)).toBe(false);
  });

  it.each([-1, 1.5, NaN, Infinity])(
    'rejects invalid quantities without changing the count: %s',
    (quantity) => {
      expect(() => service.addBooks(quantity)).toThrow();
      expect(() => service.borrowBooks(quantity)).toThrow();
      expect(() => service.returnBooks(quantity)).toThrow();
      expect(() => service.isAvailable(quantity)).toThrow();
      expect(service.getAvailableBooks()).toBe(50);
    },
  );
});
