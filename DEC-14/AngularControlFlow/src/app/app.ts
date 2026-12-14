import { Component, signal } from '@angular/core';
import { ControlFlow } from './control-flow/control-flow';

@Component({
  imports: [ControlFlow],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularControlFlow');
}