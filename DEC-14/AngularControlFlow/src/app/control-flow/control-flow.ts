import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control-flow',
  styleUrl: './control-flow.css',
  templateUrl: './control-flow.html',
})
export class ControlFlow {

  students = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ];

  products = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];

 day = signal(1);

days = [1, 2, 3, 4, 5, 6, 7];

cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

showCities = true;

deleteCity(index: number) {
  this.cities.splice(index, 1);
}

clearAll() {
  this.cities = [];
}

toggleCities() {
  this.showCities = !this.showCities;
}

}