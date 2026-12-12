import { Component, inject } from '@angular/core';
import { Employee } from './employee';
import { Calculator } from './calculator/calculator';

@Component({
  imports: [Calculator],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly employees = inject(Employee).getEmployees();
}
