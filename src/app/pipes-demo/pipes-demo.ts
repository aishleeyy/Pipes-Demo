import { DatePipe, UpperCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, LowerCasePipe, PercentPipe, JsonPipe, AsyncPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, UpperCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, LowerCasePipe, PercentPipe, JsonPipe, AsyncPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo implements OnInit {
  presentDate = new Date();
  price: number = 20000;
  Fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"];
  decimalNum1: number = 8.7589623;
  decimalNum2: number = 5.43;
  mixedCaseText: string = "ANGULAR Pipes Are POWERFUL";
  percentValue: number = 0.7589;
  user = {
    name: "Haruto Tanaka",
    role: "Developer",
    location: "Tokyo"
  };
  time$: Observable<Date>;

  constructor() {
    this.time$ = interval(1000).pipe(
      map(() => new Date())
    );
  }

  ngOnInit() {

  }
}
