import { Component } from '@angular/core';
import { FormGroup, FormControl, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-work-exprience',
  styleUrl: './work-exprience.css',
  templateUrl: './work-exprience.html',
})
export class WorkExprience {
orderForm = new FormGroup({

    employeeName: new FormControl('', Validators.required),
    email:new FormControl('', [Validators.required, Validators.email]),

    Exprience: new FormArray([
      this.createExprience()
    ])

  });

  createExprience(){

    return new FormGroup({

      companyname: new FormControl('', Validators.required),

      designation: new FormControl(0, [
        Validators.required,
        Validators.min(1)
      ]),

      yearOfExprience: new FormControl(1, [
        Validators.required,
        Validators.min(1)
      ]),
      previousSalary: new FormControl(0, [
        Validators.required,
        Validators.min(0)
      ])

    });

  }

  get Exprience() {
    return this.orderForm.controls.Exprience;
  }

  addExprience() {
    this.Exprience.push(this.createExprience());
  }

  removeExprience(index: number) {
    this.Exprience.removeAt(index);
  }

  get totalAmount() {

    let total = 0;

    for (let exprience of this.Exprience.controls) {

      let yearOfExprience = exprience.controls.yearOfExprience.value ?? 0;
      let previousSalary = exprience.controls.previousSalary.value ?? 0;

      total += yearOfExprience * previousSalary; // total = total + (yearOfExprience * previousSalary)

    }

    return total;
  }

  submitOrder() {
    if (this.orderForm.valid && this.Exprience.controls.length > 0) {
      console.log(this.orderForm.value);
      console.log('Total Amount:', this.totalAmount);
    }
  }

}
