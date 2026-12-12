import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';
import { EmployeeList } from './employee-list/employee-list';
import { ProductList } from './product/product';
@Component({
  imports: [RouterOutlet, Employee, EmployeeList, ProductList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
    name = 'Rahul Sharma';
    salary = 85000;
    department = 'IT';

    updateSalary(newSalary: number) {
      this.salary = newSalary;
    }
}
