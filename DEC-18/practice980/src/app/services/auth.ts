// import { Injectable, signal } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Auth {
  
//   isLoggedIn = signal(false);

//   login(username: string, password: string): boolean {

//     if (username === 'admin' && password === '1234') {

//       this.isLoggedIn.set(true);

//       return true;
//     }

//     return false;
//   }

//   logout() {
//     this.isLoggedIn.set(false);
//   }

// }

import { Injectable, PLATFORM_ID, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, catchError, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  token = signal(this.isBrowser ? localStorage.getItem('accessToken') ?? '' : '');

  role = signal(this.isBrowser ? localStorage.getItem('role') ?? '' : '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {

        if (this.isBrowser) {
          localStorage.setItem('accessToken', response.accessToken);
        }

        this.token.set(response.accessToken);

      }),

      switchMap(() =>

        this.http.get<UserProfile>(
          'https://dummyjson.com/auth/me'
        )

      ),

      tap(user => {

        this.role.set(user.role);

        if (this.isBrowser) {
          localStorage.setItem('role', user.role);
        }

      }),

      catchError(error => {

        this.logout();

        return throwError(() => error);

      })

    );

  }

  logout() {

    if (this.isBrowser) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('role');
    }

    this.token.set('');
    this.role.set('');

  }

}