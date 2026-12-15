import { Component } from '@angular/core';
import { of, map, filter, interval, take } from 'rxjs';
@Component({
  imports: [],
  selector: 'app-execrises',
  styleUrl: './execrises.css',
  templateUrl: './execrises.html',
})
export class Execrises {

// use of() and map() to calculate the squares of five numbers
// startObservable() {

//   let observable = of(1, 2, 3, 4, 5);

//   observable.pipe(
//     map(num => num * num)
//   ).subscribe(value => {
//     console.log(value);
//   });

// }

//use filter() to display the salaries geater than 50,000
// startObservable(){
//   let salaries = of(40000, 55000, 60000, 45000, 70000);

//   salaries.pipe(
//     filter(salary => salary > 50000)
//   ).subscribe(value => {
//     console.log(value);
//   });
// }

//use interval and take() to generate ten numbers
// startObservable(){
//   let numbers = interval(1000);

//   numbers.pipe(
//     take(10)
//   ).subscribe(value => {
//     console.log(value);
//   });
// }

//generate multiples of 5 every second and automatically stop after 10 emissions
// startObservable(){
//   let multiplesOfFive = interval(1000);

//   multiplesOfFive.pipe(
//     map(num => num * 5),
//     take(10)
//   ).subscribe(value => {
//     console.log(value);
//   });
// }

//generate numbers every second,filter odd numbers and calculate their squares and stop after 5 emissions
startObservable(){
  let multiplesOfFive = interval(1000);

  multiplesOfFive.pipe(
    filter(num => num %2 !== 0),
    map(num => num * num),
    take(5)
  ).subscribe(value => {
    console.log(value);
  });
}

}
