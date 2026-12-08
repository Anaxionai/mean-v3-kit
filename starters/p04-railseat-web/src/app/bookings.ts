import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from './api';
import { Seats } from './seats';
import { Booking, Seat } from './types';

/** One card on My bookings: a saved PNR, its booking once loaded, and its state. */
export interface BookingCard {
  pnr: string;
  booking: Booking | null;
  /** A message for the card, such as a 404, or null. */
  error: string | null;
  /** True while this booking is being cancelled. */
  busy: boolean;
}

/** Booking and cancelling, and the cards of My bookings. */
@Service()
export class Bookings {
  private api = inject(Api);
  private seats = inject(Seats);

  /** The cards of My bookings (task 14). */
  readonly cards = signal<BookingCard[]>([]);

  /**
   * Book `seat` for `passenger` optimistically: the seat shows as booked at
   * once, and goes back if the API says no.
   */
  book(seat: Seat, passenger: { name: string; age: number }): Observable<Booking> {
    // TODO(task 13): previous = seats.markBooked(seat.seat_id); then
    //   api.post<Booking>('/bookings', { journey_id, seat_id, passenger }),
    //   piped through tap (savePnr from ../pnrs), catchError (seats.restore,
    //   then rethrow with throwError(() => e)) and finalize (seats.refresh()).
    throw new Error(`TODO(task 13): book seat ${seat.seat_id}`);
  }

  /** One card per saved PNR, each filled by its own GET /bookings/<pnr>. */
  load(): void {
    throw new Error('TODO(task 14): load the saved PNRs into cards');
  }

  /** DELETE /bookings/<pnr>, with the card busy while it runs. */
  cancel(pnr: string): void {
    // TODO(task 14): at first only set busy back to false on success; after
    //   the stale-card hunt, put the DELETE answer into the card and refresh
    //   the seats when seats.journeyId is the booking's journey_id.
    throw new Error(`TODO(task 14): cancel ${pnr}`);
  }

  /** Change one card. Write it with cards.update and a new card object. */
  private update(pnr: string, change: Partial<BookingCard>): void {
    throw new Error(`TODO(task 14): update the card of ${pnr}`);
  }
}
