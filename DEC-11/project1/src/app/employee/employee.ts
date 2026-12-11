import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // employeeID=101;
  // employeeName='John Doe';
  // employeeSalary=50000;
  // employeeDepartment='IT';
  // employeeJoiningDate='2022-01-01';
  // employeeEmail='john.doe@example.com';
  // employeePhone='123-456-7890';

  // isDisabled=true;
  // website="https://www.example.com"

  // employeeName : string='likhith';

  // salary=1000;
  // increaseSalary() {
  //   this.salary += 100;
  // }
  // decreaseSalary() {
  //   this.salary -= 500;
  // }
  // resetSalary() {
  //   this.salary = 1000;
  // }
  //two way binding
employeeId=101;
employeeName='likhith';
employeeSalary=50000; 
employeeDepartment='IT';
employeeJoiningDate='2022-01-01';
employeeEmail='likhith@example.com';
employeePhone='123-456-7890';



}
