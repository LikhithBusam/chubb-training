// import { Component, inject, signal } from '@angular/core';
// import { ActivatedRoute } from '@angular/router';

// @Component({
//   selector: 'app-routing-query',
//   imports: [],
//   templateUrl: './routing-query.html',
//   styleUrl: './routing-query.css'
// })
// export class RoutingQuery {

//   route = inject(ActivatedRoute);

//   department = signal('');

//   constructor() {

//     this.route.queryParamMap.subscribe(params => {

//       this.department.set(params.get('department') ?? 'All');

//     });

//   }
// }

import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './routing-query.html',
  styleUrl: './routing-query.css'
})
export class Employees {

}