import { Component } from '@angular/core';

/** The search form passengers start from. Route: '' */
@Component({
  imports: [],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {
  // TODO(task 11): import ReactiveFormsModule; `form = searchForm()` (from
  //   ./search-form); inject Router. On submit: if the form is invalid, call
  //   markAllAsTouched() and let the template show each message; else
  //   router.navigate(['/results'], { queryParams }) with the trimmed,
  //   uppercased codes and the date.
}
