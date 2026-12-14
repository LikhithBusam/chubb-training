import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  FormArray as AngularFormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-form-array',
  styleUrl: './form-array.css',
  templateUrl: './form-array.html',
})
export class FormArray {
   employeeForm = new FormGroup({

    name: new FormControl('', Validators.required),

    skills: new AngularFormArray([
      new FormControl('', Validators.required)
    ])

  });

  get skills() {
    return this.employeeForm.controls.skills;
  }

  addSkill() {
    this.skills.push(
      new FormControl('', Validators.required)
    );
  }

  removeSkill(index: number) {
    this.skills.removeAt(index);
  }

  submitForm() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
    }
  }


}
