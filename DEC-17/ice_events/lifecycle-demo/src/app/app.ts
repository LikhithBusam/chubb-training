// import { Component, signal } from '@angular/core';
// import { Employee } from './components/employee/employee';

// @Component({
//   imports: [Employee],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   showEmployee = signal(false);

//   salary = signal(50000);

//   showComponent() {
//     this.showEmployee.set(true);
//   }

//   hideComponent() {
//     this.showEmployee.set(false);
//   }

//   increaseSalary() {
//     this.salary.update(value => value + 5000);
//   }

// }



// import { Component } from '@angular/core';
// import { Highlight } from './directive/highlight';

// @Component({
//   selector: 'app-root',
//   imports: [Highlight],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

// }

//pipes

  // import { CommonModule } from '@angular/common';
  // import { Component } from '@angular/core';

  // @Component({
  //   selector: 'app-root',
  //   imports: [CommonModule],
  //   templateUrl: './app.html',
  //   styleUrl: './app.css'
  // })
  // export class App {
//   name = 'john doe';
//   salary = 50000;
//   joiningDate = '2024-01-15';
//   performance = 0.85;
//   rating = 4.5;

//   employee = {
//     name: this.name,
//     salary: this.salary,
//     joiningDate: this.joiningDate,
//     performance: this.performance,
//     rating: this.rating,
//   };
// }

//maskpipe
  import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { DiscountPipe } from './pipes/discount-pipe';
import { FileSizePipe } from './pipes/file-size-pipe';
import { Card } from './components/card/card';

  @Component({
    selector: 'app-root',
    imports: [CurrencyPipe, DiscountPipe, FileSizePipe,Card],
    templateUrl: './app.html',
    styleUrl: './app.css'
  })
  export class App {
    fileSize = 2048;
    // marks = 85;

// policyNumber = '1234567890';
// accountNumber = '9876543210'; 
// mobileNumber = '1234567890';



  }