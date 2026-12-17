import { EmployeePipe } from './employee-pipe';

describe('EmployeePipe', () => {
  it('returns the grade at each range boundary', () => {
    const pipe = new EmployeePipe();
    const cases: [number, string][] = [
      [0, 'Poor'], [39, 'Poor'],
      [40, 'Average'], [59, 'Average'],
      [60, 'Good'], [74, 'Good'],
      [75, 'Very Good'], [89, 'Very Good'],
      [90, 'Excellent'], [100, 'Excellent'],
    ];

    for (const [marks, grade] of cases) {
      expect(pipe.transform(marks)).toBe(grade);
    }
  });

  it('rejects invalid scores', () => {
    const pipe = new EmployeePipe();
    for (const marks of [-1, 101, NaN, Infinity, -Infinity]) {
      expect(pipe.transform(marks)).toBe('Invalid Score');
    }
  });
});
