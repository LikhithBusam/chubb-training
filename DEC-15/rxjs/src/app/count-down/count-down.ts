
import { Component, signal, computed, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-count-down',
  styleUrl: './count-down.css',
  templateUrl: './count-down.html',
})
export class CountDown implements OnDestroy {

  // Initial countdown value
  counter = signal(10);

  subscription?: Subscription;

  // Convert seconds into MM:SS format
  time = computed(() => {
    const minutes = Math.floor(this.counter() / 60);
    const seconds = this.counter() % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  });

  // Start countdown
  startCounter() {

    // Prevent multiple subscriptions
    if (this.subscription && !this.subscription.closed) {
      return;
    }

    if (this.counter() === 0) {
      return;
    }

    this.subscription = interval(1000).subscribe(() => {

      this.counter.update(value => value - 1);

      console.log('Counter:', this.counter());

      // Stop automatically when countdown reaches zero
      if (this.counter() === 0) {
        this.stopCounter();
      }

    });

  }

  // Stop countdown
  stopCounter() {

    this.subscription?.unsubscribe();
    this.subscription = undefined;

    console.log('Timer stopped');

  }

  // Reset countdown
  resetCounter() {

    this.stopCounter();

    this.counter.set(10);

  }

  // Lifecycle hook
  ngOnDestroy() {

    console.log('Component destroyed');

    this.stopCounter();

  }

}
