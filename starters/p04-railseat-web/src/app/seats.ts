import { inject, Service, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Api } from './api';
import { Seat } from './types';

/**
 * The seats of one journey, kept fresh in one place. The seat map shows them;
 * booking (task 13) and cancelling (task 14) change or reload them.
 */
@Service()
export class Seats {
  private api = inject(Api);
  /** The request that is loading the seats now, if one is. */
  private running?: Subscription;

  /** The journey last loaded, for refresh(). Empty before the first load. */
  journeyId = '';
  /** The seats of that journey. */
  readonly list = signal<Seat[]>([]);
  /** True while a load is running. */
  readonly loading = signal(false);
  /** A message for the page, or null when the last load worked. */
  readonly error = signal<string | null>(null);

  /** Load the seats of this journey into `list`, setting `loading` and `error`. */
  load(journeyId: string): void {
    // TODO(task 12): keep journeyId; unsubscribe `running` first; set loading;
    //   keep the subscription of api.get<Seat[]>('/journeys/<id>/seats') in
    //   `running`, and on the answer set list (or error), then clear loading.
    //   A 404 means there is no such journey.
    throw new Error(`TODO(task 12): load the seats of journey ${journeyId}`);
  }

  /** Load the same journey again, so the list shows the server's truth. */
  refresh(): void {
    throw new Error('TODO(task 12): load journeyId again');
  }

  /**
   * Show a seat as booked before the server answers. Stops a running load
   * first, so an old answer cannot undo the change. Returns the list as it
   * was, for restore().
   */
  markBooked(seatId: string): Seat[] {
    throw new Error(`TODO(task 13): mark seat ${seatId} booked with list.update`);
  }

  /** Put back the list that markBooked() returned. */
  restore(previous: Seat[]): void {
    throw new Error('TODO(task 13): restore the seats');
  }
}
