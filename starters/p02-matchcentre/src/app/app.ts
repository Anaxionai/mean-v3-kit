import { Component } from '@angular/core';

// The root component. Its page is in app.html.
//
// Match Centre has one page, so RouterOutlet is not in `imports` (it would
// give the warning NG8113).
//
// TODO(task 11): add `match = sample` (from ../sample, which you write in
//   task 10), and list Scorecard and Commentary in `imports`.
// TODO(task 12): take out `match`. Inject HttpClient, get /meta once
//   (FEED_URL from ../config) into a `meta` signal for the header, and add
//   `live = signal(true)` for a button that switches it, labelled Pause or
//   Resume. List LiveMatch in `imports` in place of Scorecard and Commentary.
@Component({
  imports: [],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
