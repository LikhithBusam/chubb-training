import { Component } from '@angular/core';
import { of, map, filter } from 'rxjs';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.html',
  styleUrl: './filter.css'
})
export class Filter {

  startObservable() {

    let observable = of(100, 200, 300, 400);

    observable.pipe( // attach operators to the observable using pipe

     filter(value => value % 2 ==0)

    ).subscribe(value => {

      console.log(value);

    });

  }

}