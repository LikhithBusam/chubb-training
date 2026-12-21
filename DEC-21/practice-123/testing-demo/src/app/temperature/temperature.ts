import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  temperature = signal(24);

  increase(): void {
    this.temperature.update(value => Math.min(value + 1, 30));
  }

  decrease(): void {
    this.temperature.update(value => Math.max(value - 1, 16));
  }

  reset(): void {
    this.temperature.set(24);
  }
}
