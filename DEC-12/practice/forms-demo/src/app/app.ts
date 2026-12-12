import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { EmployeeForm } from './employee-form/employee-form';

@Component({
  imports: [EmployeeForm],
  selector: 'app-root',
  styleUrls: ['./app.css'],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('forms-demo');
}
