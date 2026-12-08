// The JSON of your RailSeat API from P3, as the web app sees it. Ids are
// strings in JSON. Check each field against your own API's answers (task 10,
// step 2) and change it here if your API spells it differently.

/** One train of GET /trains/search?from=&to=&date= */
export interface TrainResult {
  journey_id: string;
  train_number: string;
  train_name: string;
  /** Departure and arrival times as the API sends them. */
  departs: string;
  arrives: string;
  free_seats: number;
}

/** One seat of GET /journeys/:journeyId/seats */
export interface Seat {
  seat_id: string;
  /** The coach code, such as "B1". */
  coach: string;
  travel_class: string;
  number: number;
  booked: boolean;
}

/** One booking: the answer of POST /bookings, GET /bookings/:pnr and DELETE /bookings/:pnr */
export interface Booking {
  pnr: string;
  /** In lower case, as the API sends it: "confirmed" or "cancelled". */
  status: string;
  journey_id: string;
  travel_date: string;
  train_number: string;
  train_name: string;
  coach: string;
  seat_number: number;
  passenger_name: string;
}
