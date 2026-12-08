import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Where roleGuard sends a signed-in user whose role may not open a page.
 * Route: 'forbidden' (task 13). Ready as it is: the heading is the UI
 * contract's text, which roles.spec.ts expects.
 */
@Component({
  imports: [RouterLink],
  selector: 'app-forbidden',
  template: `
    <h1>You do not have access to this page</h1>
    <p><a routerLink="/">Back to Search</a></p>
  `,
})
export class Forbidden {}
