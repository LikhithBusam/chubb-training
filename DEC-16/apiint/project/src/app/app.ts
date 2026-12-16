import { Component, signal } from '@angular/core';
import { PostComponent } from './components/post/post';

@Component({
  imports: [PostComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('project');
}
