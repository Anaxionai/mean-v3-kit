// The live map of every rider (task 18). Leaflet 1.9.4 and its types are in package.json.
// You will need: afterNextRender, DestroyRef, ElementRef, inject, signal and viewChild from
// '@angular/core'; * as L from 'leaflet'; WS_URL from '../../config'; and connectLive from
// '../../../../ws/src/client' (no .ts at the end: the Angular build refuses it).
import { Component } from '@angular/core';

/**
 * rider-map.html: a <section aria-label="Live map"> (the UI contract) with a status line
 * ("Live" or "Reconnecting in N s", and the number of riders, from signals) and <div #map>.
 *
 * In the constructor, afterNextRender: L.map on the viewChild div's nativeElement, centred on
 * Pune (18.5204, 73.8567) at zoom 13; L.tileLayer with OpenStreetMap's address from the
 * Leaflet quick start, maxZoom 19 and the attribution "© OpenStreetMap contributors", with
 * your own comment on the tile usage policy above it; connectLive to `${WS_URL}/ws/riders`;
 * one L.circleMarker per rider id in a Map, moved with setLatLng; every 10 seconds,
 * console.log(`markers on map: ${n}`). DestroyRef.onDestroy stops the socket and the
 * interval, and calls map.remove().
 *
 * TODO(task 18): write it, in this class and rider-map.html.
 */
@Component({
  selector: 'app-rider-map',
  templateUrl: './rider-map.html',
  styleUrl: './rider-map.css',
})
export class RiderMap {}
