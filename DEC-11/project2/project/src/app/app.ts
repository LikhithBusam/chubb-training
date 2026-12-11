
import { Component } from '@angular/core';
import { Maths } from './maths/maths';

@Component({
  selector: 'app-root',
  imports: [Maths],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentName = 'Arjun Kumar';

  marks = {
    mathematics: 75,
    science: 80,
    english: 85
  };

  get totalMarks() {
    return this.marks.mathematics +
           this.marks.science +
           this.marks.english;
  }

  get percentage() {
    return (this.totalMarks / 300) * 100;
  }

  get result() {
    return Object.values(this.marks).every(mark => mark >= 35)
      ? 'PASS'
      : 'FAIL';
  }

  updateMarks(updatedMarks: typeof this.marks) {
    this.marks = updatedMarks;
  }
}
