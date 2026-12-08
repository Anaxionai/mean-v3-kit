// Your Vitest tests for score.ts. `npm test` runs every file in src/ whose
// name ends in .test.ts or .spec.ts.
//
// TODO(task 10): turn each of the first three it.todo below into a test with
//   one expect case on your saved sample, such as its first innings. Work out
//   each expected value by hand from src/live-sample.json before you write it
//   down. Import what you need: `expect` from 'vitest', `sample` from
//   './sample' and the functions from './score'.
// TODO(task 13): turn the last it.todo into a test of runRatePoints on your
//   sample's first innings: one point per completed over (20 for a full
//   innings).
import { describe, it } from 'vitest';

describe('score.ts on my saved sample', () => {
  it.todo('inningsRuns gives the runs of an innings');
  it.todo('inningsWickets gives the wickets of an innings');
  it.todo('oversText gives the overs of an innings');
  it.todo('runRatePoints gives one point per completed over');
});
