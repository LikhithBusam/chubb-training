import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type Role = 'admin' | 'user';
export interface Session {
  username: string;
  role: Role;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly sessionState = signal<Session | null>(this.readSession());
  readonly session = this.sessionState.asReadonly();
  readonly isLoggedIn = computed(() => this.session() !== null);

  private readSession(): Session | null {
    if (!this.isBrowser) return null;
    const saved = localStorage.getItem('helpdesk-session');
    if (!saved) return null;
    const session: unknown = JSON.parse(saved);
    if (typeof session !== 'object' || session === null || !('username' in session) ||
        typeof session.username !== 'string' || !('role' in session) ||
        (session.role !== 'admin' && session.role !== 'user')) {
      throw new Error('Invalid saved helpdesk session. Clear helpdesk-session from local storage.');
    }
    return { username: session.username, role: session.role };
  }

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin123') {
      this.setSession({ username, role: 'admin' });
      return true;
    }
    if (username === 'user' && password === 'user123') {
      this.setSession({ username, role: 'user' });
      return true;
    }
    return false;
  }

  loginDemo(role: Role): void {
    this.setSession({ username: `demo-${role}`, role });
  }

  private setSession(session: Session): void {
    if (this.isBrowser) localStorage.setItem('helpdesk-session', JSON.stringify(session));
    this.sessionState.set(session);
  }

  logout(): void {
    if (this.isBrowser) localStorage.removeItem('helpdesk-session');
    this.sessionState.set(null);
  }
}
