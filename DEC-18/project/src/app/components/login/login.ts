import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    this.errorMessage.set('');

    this.auth.login(username, password).subscribe({
      next: () => void this.router.navigate(['/dashboard/profile']),
      error: () => this.errorMessage.set('Login failed. Please check your credentials and try again.'),
    });

  }

}