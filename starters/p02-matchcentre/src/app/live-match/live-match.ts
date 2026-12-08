import { Component, signal } from '@angular/core';
import { MatchState } from '../../types';

/**
 * The live part of the page: it asks the replay server for /live every
 * 2 seconds, and stops asking when it is removed from the page (Pause).
 */
@Component({
  // TODO(task 12): list Scorecard and Commentary here.
  // TODO(task 13): and RunRateChart.
  imports: [],
  selector: 'app-live-match',
  templateUrl: './live-match.html',
})
export class LiveMatch {
  /** The latest answer of /live, or null before the first one. */
  match = signal<MatchState | null>(null);

  // TODO(task 12): a `computed` score line for the latest innings, such as
  //   "GT 145/3 (15.2 overs)", from inningsRuns, inningsWickets and oversText.
  // TODO(task 13): `points = computed(...)`: the runRatePoints of the latest
  //   innings, for <app-run-rate-chart>.
  // TODO(task 14): an `error` signal (string or null) and a `lastUpdate`
  //   signal with the time of the last good answer.

  constructor() {
    // TODO(task 12): inject HttpClient as a field. Here, poll FEED_URL + '/live'
    //   (from ../../config): at once, then every 2 seconds, with interval,
    //   startWith, exhaustMap and takeUntilDestroyed, and set `match` with
    //   each answer. Add an effect that sets document.title from the score,
    //   such as "GT 145/3 · Match Centre".
    // TODO(task 14): catch a failed request inside exhaustMap, on the get, so
    //   polling goes on. Set `error`; after a success, clear it and save the
    //   time in `lastUpdate`. The last good match stays on screen.
    throw new Error('TODO(task 12): poll /live every 2 seconds');
  }
}
