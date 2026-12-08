// Unit tests for search-form.ts. Run them with: npm test
//
// TODO(task 11): import what you need from './search-form' and from 'vitest'
//   (expect), write each case, and change `it.skip` to `it` as you go. Never
//   type a fixed future date: work it out from today, or the test fails later.
import { describe, it } from 'vitest';

describe('search form rules', () => {
  it.skip('accepts a valid search', () => {
    throw new Error('TODO(task 11): NDLS to BCT on a future date has no errors');
  });

  it.skip('accepts the one-letter code R', () => {
    throw new Error('TODO(task 11): R to HWH has no errors');
  });

  it.skip('accepts lowercase codes with spaces', () => {
    throw new Error('TODO(task 11): " ndls " passes stationCode, as NDLS would');
  });

  it.skip('refuses the same station twice', () => {
    throw new Error('TODO(task 11): differentStations gives an error for NDLS to NDLS');
  });

  it.skip('refuses yesterday', () => {
    throw new Error('TODO(task 11): notInPast gives an error for yesterday');
  });

  it.skip('refuses 2026-02-30', () => {
    throw new Error('TODO(task 11): notInPast gives an error for a date that does not exist');
  });

  it.skip('refuses an empty To', () => {
    throw new Error('TODO(task 11): an empty To gives an error');
  });
});
