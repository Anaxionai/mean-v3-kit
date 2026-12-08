// Shortly's analytics page (task 25). stats.ts holds the two calls, ../days.ts holds fillDays.
// You will need: inject, signal and computed from '@angular/core'; FormGroup, FormControl and
// ReactiveFormsModule from '@angular/forms' (put ReactiveFormsModule in imports); Stats and
// fillDays.
//
// TODO(task 25): call stats.top() once and keep the answer in a signal, with an error signal
//   for the error text.
// TODO(task 25): a FormGroup with one control for the short code. On submit, stats.clicks(code)
//   into a signal.
// TODO(task 25): computed signals: the days from fillDays(per_day), and the largest count, for
//   the width of each bar.
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
