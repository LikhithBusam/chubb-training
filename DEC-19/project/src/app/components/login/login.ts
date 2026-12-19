import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, Role } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html'
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly error = signal('');

  login(username: string, password: string): void {
    if (this.auth.login(username, password)) {
      this.navigateAfterLogin();
    } else {
      this.error.set('Invalid username or password.');
    }
  }

  demo(role: Role): void {
    this.auth.loginDemo(role);
    this.navigateAfterLogin();
  }

  private navigateAfterLogin(): void {
    const target = this.route.snapshot.queryParamMap.get('returnUrl');
    void this.router.navigateByUrl(target?.startsWith('/') && !target.startsWith('//') ? target : '/dashboard');
  }
}
