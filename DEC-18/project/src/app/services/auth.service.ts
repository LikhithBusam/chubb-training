import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loggedIn = signal(false);
  readonly isLoggedIn = this.loggedIn.asReadonly();

  login(username: string, password: string): boolean {
    if (username !== 'admin' || password !== '1234') {
      return false;
    }

    this.loggedIn.set(true);
    return true;
  }

  logout(): void {
    this.loggedIn.set(false);
  }
}
