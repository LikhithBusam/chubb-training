import { Component } from '@angular/core';
import { interval, take, map, filter } from 'rxjs';

@Component({
  selector: 'app-take',
  imports: [],
  templateUrl: './take.html',
  styleUrl: './take.css'
})
export class Take {

  startObservable() {

    interval(1000).pipe(
      map(value => value *10),
      filter(value => value > 20),
      take(5)).subscribe(value => {

      console.log(value);

    });

  }

}