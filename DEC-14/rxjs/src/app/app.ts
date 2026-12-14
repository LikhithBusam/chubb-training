import { Component, signal } from '@angular/core';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';

@Component({
  imports: [RxjsDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs');
}
