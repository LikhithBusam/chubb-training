// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     // SetTimeout has TWO parameters, 
//     // first is the callback function and 
//     // second is the time in milliseconds 

//     setTimeout(() => {
//       subscriber.next(10);
//     }, 1000); 
//     setTimeout(() => {
//       subscriber.next(20);
//     }, 2000);

//     setTimeout(() => {
//       subscriber.next(30);
//     }, 3000);

//     setTimeout(() => {
//       subscriber.next(40);
//       subscriber.complete();
//     }, 4000);

//   });

//   observable.subscribe(value => {
//     console.log('Received:', value);
//   });

//   console.log('Subscription started');

// }

//   }






// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(10);
//     subscriber.next(20);
//     subscriber.next(30);

//     subscriber.complete();

//   });

//   observable.subscribe({

//     next: value => {
//       console.log('Received:', value);
//     },

//     error: err => {
//       console.log('Error:', err);
//     },

//     complete: () => {
//       console.log('Execution completed');
//     }

//   });

// }

//   }




// import { Component } from '@angular/core';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-rxjs-demo',
//   imports: [],
//   templateUrl: './rxjs-demo.html',
//   styleUrl: './rxjs-demo.css'
// })
// export class RxjsDemo {

//   startObservable() {

//   let observable = new Observable<number>(subscriber => {

//     subscriber.next(10);
//     subscriber.next(20);
//     subscriber.error("something went wrong")
//     subscriber.next(30);

//     subscriber.complete();

//   });

//   observable.subscribe({

//     next: value => {
//       console.log('Received:', value);
//     },

//     error: err => {
//       console.log('Error:', err);
//     },

//     complete: () => {
//       console.log('Execution completed');
//     }

//   });

// }

//   }


import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {

  startObservable() {

  let observable = new Observable<number>(subscriber => {

    subscriber.next(1500);
    subscriber.next(1550);
    subscriber.next(1480);

    subscriber.error('Connection to server lost');

  });

  observable.subscribe({

    next: price => {
      console.log('Current stock price:', price);
    },

    error: err => {
      console.log('Connection failed:', err);
    },

    complete: () => {
      console.log('Market closed');
    }

  });

}

}