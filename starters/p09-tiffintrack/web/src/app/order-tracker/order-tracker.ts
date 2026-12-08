// One order's page, live (task 19). You will need: effect, input and signal from
// '@angular/core'; WS_URL from '../../config'; connectLive from '../../../../ws/src/client'
// (no .ts); and STEPS, LABELS, Step and applyStatus from '../../timeline'.
import { Component } from '@angular/core';

/**
 * orderId = input.required<string>(): App passes the id from ?order=<id>.
 * In the constructor, an effect calls connectLive with `${WS_URL}/ws/orders/<id>`, and
 * onCleanup(stop).
 * On { type: 'snapshot', order }: set a status signal, and each step's time from
 * order.timeline. On { type: 'status', status, at }: update the status with applyStatus,
 * and keep the time.
 * order-tracker.html: an <ol> with one <li> per step (@for), using LABELS: done steps with
 * their time, the current one in bold, later ones grey.
 *
 * TODO(task 19): write it, in this class and order-tracker.html.
 */
@Component({
  selector: 'app-order-tracker',
  templateUrl: './order-tracker.html',
  styleUrl: './order-tracker.css',
})
export class OrderTracker {}
