import { Component, input } from '@angular/core';
import { RunRatePoint } from '../../types';

/** The run-rate chart: one point per completed over, drawn as an SVG line. */
@Component({
  imports: [],
  selector: 'app-run-rate-chart',
  templateUrl: './run-rate-chart.html',
})
export class RunRateChart {
  /** The points to draw, made by runRatePoints in score.ts. */
  points = input.required<RunRatePoint[]>();

  // TODO(task 13): `line = computed(...)`, which turns the points into one
  //   string such as "20,60 40,100": x is over * 20 and y is
  //   200 - runRate * 10. Then a second computed that reads the last point,
  //   for the sentence under the chart.
}
