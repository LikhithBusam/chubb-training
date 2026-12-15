import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Cricket {
  private score = new BehaviorSubject<number>(0);

  score$ = this.score.asObservable();

  addRuns(runs: number) {
    let currentScore = this.score.getValue();
    this.score.next(currentScore + runs);
  }

  resetScore() {
    this.score.next(0);
  }
}
