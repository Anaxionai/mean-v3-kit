// Calls to Shortly's API (task 25, step 6), with HttpClient (provideHttpClient() is in
// app.config.ts already). The address is environment.apiUrl in src/environments/.
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { DayClicks } from '../days';
import { environment } from '../environments/environment';

// The answer of GET /links/:code/stats.
export interface LinkStats {
  code: string;
  url: string;
  clicks: number;
  created_at: string;
  expires_at: string | null;
  per_day: DayClicks[];
}

// One row of GET /stats/top.
export interface TopLink {
  code: string;
  url: string;
  clicks: number;
}

@Service()
export class Stats {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  // GET /stats/top?limit=10. The error reaches the subscriber when the answer is not OK.
  top(): Observable<TopLink[]> {
    throw new Error(`TODO(task 25): get ${this.base}/stats/top?limit=10`);
  }

  // GET /links/<code>/stats (404 for an unknown code).
  clicks(code: string): Observable<LinkStats> {
    throw new Error(`TODO(task 25): get ${this.base}/links/${code}/stats`);
  }
}
