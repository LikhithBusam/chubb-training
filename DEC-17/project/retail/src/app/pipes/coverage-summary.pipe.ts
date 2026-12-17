import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'coverageSummary' })
export class CoverageSummaryPipe implements PipeTransform {
  transform(coverage: string[]): string {
    return coverage.join(' / ');
  }
}
