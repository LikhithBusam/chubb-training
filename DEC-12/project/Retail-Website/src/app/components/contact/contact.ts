
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  submitted = false;

  onSubmit(form: NgForm): void {

    if (form.valid) {

      console.log('Contact Form Data:', form.value);

      this.submitted = true;

      form.resetForm();

    }

  }

}
