import { Component } from '@angular/core';

/** The bookings made in this browser. Route: 'bookings' */
@Component({
  imports: [],
  selector: 'app-my-bookings',
  styleUrl: './my-bookings.css',
  templateUrl: './my-bookings.html',
})
export class MyBookings {
  // TODO(task 14): inject Bookings (protected, for the template) and call
  //   bookings.load() in the constructor. A cancel(pnr) method that asks with
  //   window.confirm first, then calls bookings.cancel(pnr). Import RouterLink
  //   for the empty state's link.
}
