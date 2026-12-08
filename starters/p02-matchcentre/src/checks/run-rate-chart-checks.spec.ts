// Starter checks for RunRateChart. The check draws the chart from two made-up
// points and reads the SVG.
// When you finish task 13, delete ".skip" from the group and run `npm test`.

import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { RunRateChart } from '../app/run-rate-chart/run-rate-chart';

// TODO(task 13): delete ".skip" on the next line when the chart works.
describe.skip('task 13: the run-rate chart draws its points input', () => {
  it('draws one polyline point per over, with x = over * 20, and labels the chart', () => {
    const fixture = TestBed.createComponent(RunRateChart);
    fixture.componentRef.setInput('points', [
      { over: 1, runRate: 14 },
      { over: 2, runRate: 10 },
    ]);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const svg = page.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-label')).toBeTruthy();
    const points = (page.querySelector('polyline')?.getAttribute('points') ?? '').trim().split(/\s+/);
    expect(points.map((pair) => Number(pair.split(',')[0]))).toEqual([20, 40]);
    // The sentence under the chart gives the latest run rate.
    expect(page.textContent).toContain('10');
  });
});
