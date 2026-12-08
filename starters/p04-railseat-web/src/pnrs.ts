// The PNRs booked in this browser, kept in localStorage under one key.
// P4 has no sign-in yet, so My bookings lists these (task 14).

const KEY = 'railseat.pnrs';

/** The saved PNRs: JSON.parse(localStorage.getItem(KEY) ?? '[]'). */
export function loadPnrs(): string[] {
  throw new Error(`TODO(task 13): read the PNRs saved under ${KEY}`);
}

/** Add one PNR to the saved list and save it with localStorage.setItem. */
export function savePnr(pnr: string): void {
  throw new Error(`TODO(task 13): save ${pnr} under ${KEY}`);
}
