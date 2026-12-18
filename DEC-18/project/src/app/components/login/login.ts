import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly errorMessage = signal('');

  login(username: string, password: string): void {
    if (this.auth.login(username, password)) {
      void this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage.set('Invalid username or password.');
    }
  }
}
