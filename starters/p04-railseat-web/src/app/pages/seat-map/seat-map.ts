import { Component } from '@angular/core';
import { Seat } from '../../types';

/** Every seat of one journey, coach by coach. Route: 'journeys/:journeyId/seats' */
@Component({
  imports: [],
  selector: 'app-seat-map',
  styleUrl: './seat-map.css',
  templateUrl: './seat-map.html',
})
export class SeatMap {
  // TODO(task 9): journeyId = input<string>(), from the path.
  // TODO(task 12): make it input.required<string>(). Inject Seats (as a
  //   protected field, for the template) and call seats.load(this.journeyId())
  //   in an effect. With computed: the coaches, the open coach (a signal
  //   openCoach, else the first coach), its seats, and the selected seat.
  //   Keep the selected seat's seat_id (never its place in the grid) in a
  //   `selected` signal. In the constructor, refresh the seats when the tab
  //   is visible again: fromEvent(document, 'visibilitychange') with
  //   takeUntilDestroyed().
  // TODO(task 13): a `passenger` FormGroup: name (required, minLength 2) and
  //   age (min 1, max 120). Signals pending, alert and booked. book():
  //   bookings.book(seat, { name, age: Number(age) }).subscribe({ next, error });
  //   on success show the booking; on an ApiError with status 409 the
  //   someone-else message, else "Booking failed. Please try again.". After
  //   any answer, clear the selection and pending.

  /** The seat's aria-label, as the UI contract fixes it: "B1 seat 12, free". */
  label(seat: Seat): string {
    throw new Error(`TODO(task 12): the aria-label of seat ${seat.seat_id}`);
  }
}
