// import { Injectable, signal } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private readonly loggedIn = signal(false);
//   readonly isLoggedIn = this.loggedIn.asReadonly();

//   login(username: string, password: string): boolean {
//     if (username !== 'admin' || password !== '1234') {
//       return false;
//     }

//     this.loggedIn.set(true);
//     return true;
//   }

//   logout(): void {
//     this.loggedIn.set(false);
//   }
// }

import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

interface LoginResponse {
  accessToken: string;
  username: string;
  firstName: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  token = signal(typeof localStorage === 'undefined' ? '' : localStorage.getItem('accessToken') ?? '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {

        localStorage.setItem('accessToken', response.accessToken);

        this.token.set(response.accessToken);

      })

    );

  }

  logout() {

    localStorage.removeItem('accessToken');

    this.token.set('');

  }

}