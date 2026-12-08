import { Component } from '@angular/core';

/** The trains for one search. Route: 'results?from=NDLS&to=BCT&date=2026-12-01' */
@Component({
  imports: [],
  selector: 'app-results',
  styleUrl: './results.css',
  templateUrl: './results.html',
})
export class Results {
  // TODO(task 9): from, to and date as input<string>(), filled from the query
  //   parameters by withComponentInputBinding(). Import RouterLink.
  // TODO(task 10): inject Api. In an effect, read from(), to() and date(),
  //   call api.get<TrainResult[]>('/trains/search', ...), subscribe, and log
  //   the answer with console.log.
  // TODO(task 11): check the URL's values with searchForm() and setValue. If
  //   they are invalid, keep the problem for the page (a computed), and let
  //   the effect return before it calls the API.
  // TODO(task 12): keep trains, loading and error in signals. In the effect,
  //   pass onCleanup a function that unsubscribes, so a new search cancels the
  //   old one.
}
