import { Component, signal } from '@angular/core';
import { AccountRegistration } from './account-registration/account-registration';

@Component({
  imports: [AccountRegistration],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-form');
}
