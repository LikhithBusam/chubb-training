
import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface SubjectMarks {
  mathematics: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-maths',
  imports: [],
  templateUrl: './maths.html',
  styleUrl: './maths.css'
})
export class Maths {

  @Input() marks!: SubjectMarks;

  @Output() marksChange = new EventEmitter<SubjectMarks>();

  updateMark(subject: keyof SubjectMarks, change: number) {
    const newValue = this.marks[subject] + change;

    if (newValue >= 0 && newValue <= 100) {
      this.marksChange.emit({
        ...this.marks,
        [subject]: newValue
      });
    }
  }

  resetMarks() {
    this.marksChange.emit({
      mathematics: 75,
      science: 80,
      english: 85
    });
  }
}
