import { Component, signal } from '@angular/core';
import { MergeMap } from './merge-map/merge-map';

@Component({
  imports: [MergeMap],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
