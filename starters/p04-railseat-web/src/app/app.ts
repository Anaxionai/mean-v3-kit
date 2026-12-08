import { Component } from '@angular/core';
import { Search } from './pages/search/search';

// The root component. For now it shows only the Search page.
//
// TODO(task 9): import RouterOutlet and RouterLink (RouterLinkActive if you
//   like) from '@angular/router' instead of Search.
@Component({
  imports: [Search],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
