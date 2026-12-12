
import { Component, inject } from '@angular/core';
import { CalculatorService } from '../calculator';


@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {

  private calcService = inject(CalculatorService);

  addResult: number = 0;
  subResult: number = 0;
  mulResult: number = 0;
  divResult: number = 0;

  add() {
    this.addResult = this.calcService.add(3, 4);
  }

  subtract() {
    this.subResult = this.calcService.subtract(3, 4);
  }

  multiply() {
    this.mulResult = this.calcService.multiply (3, 4);
  }

  divide() {
    this.divResult = this.calcService.divide(3, 4);
  }
}
