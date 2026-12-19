import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LoginError } from '../../error-interceptor';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    this.errorMessage.set('');
    this.auth.login(username, password).subscribe({
      next: () => {
        this.router.navigate(['/payroll']);
      },
      error: (error: unknown) => {
        this.errorMessage.set(
          error instanceof LoginError
            ? error.message
            : 'Unable to log in. Please try again.'
        );
      }
    });

  }

}