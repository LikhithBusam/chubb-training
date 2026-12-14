import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, Validators, FormArray as AngularFormArray } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  imports: [JsonPipe, ReactiveFormsModule, CommonModule],
  selector: 'app-form-assessment',
  styleUrl: './form-assessment.css',
  templateUrl: './form-assessment.html',
})
export class FormAssessment {
  customerForm = new FormGroup({

    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    mobile: new FormControl('', [Validators.required, Validators.pattern('[0-9]{10}')]),

    address: new AngularFormArray([
      new FormControl('', Validators.required)
    ])

  });

  get address() {
    return this.customerForm.controls.address as AngularFormArray;
  }
max_address = 5;
  addAddress() {
    if (this.address.length < this.max_address) {
      this.address.push(
        new FormControl('', Validators.required)

      );
    }
  }

  removeAddress(index: number) {
    this.address.removeAt(index);
  }

  submitForm() {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
    }
  }

}
