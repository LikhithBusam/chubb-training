import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Cricket } from '../services/cricket';

@Component({
  imports: [AsyncPipe],
  selector: 'app-cricket-score',
  styleUrl: './cricket-score.css',
  templateUrl: './cricket-score.html',
})
export class CricketScore {
  cricket = inject(Cricket);
  score$ = this.cricket.score$;

  subscriber1 = false;
  subscriber2 = false;

  addRuns(runs: number) {
    this.cricket.addRuns(runs);
  }

  resetScore() {
    this.cricket.resetScore();
  }
}
