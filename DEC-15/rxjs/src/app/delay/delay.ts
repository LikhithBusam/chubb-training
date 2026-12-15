import { Component } from '@angular/core';
import { timer, Subscription } from 'rxjs';

@Component({
  selector: 'app-delay',
  imports: [],
  templateUrl: './delay.html',
  styleUrl: './delay.css'
})
export class Delay {

  subscription?: Subscription;

  startObservable() {

  console.log('Started');
timer(5000).subscribe({

    next: value => console.log('Timer fired:', value),

    complete: () => console.log('Completed')

  });

}

  stopObservable() {
    this.subscription?.unsubscribe();
  }

}