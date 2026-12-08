import { Component } from '@angular/core';
import { RiderMap } from './rider-map/rider-map';

// TODO(task 19): read order with new URLSearchParams(location.search) into a field. In
//   app.html, with @if, show <app-order-tracker [orderId]="..." /> when it is there, and
//   <app-rider-map /> otherwise (import OrderTracker and put it in imports).
@Component({
  imports: [RiderMap],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
