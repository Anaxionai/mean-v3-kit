import { Component, inject, signal } from '@angular/core';
import { Api } from '../../api';

/** One user of GET /admin/users. */
export interface AdminUser {
  id: string;
  email: string;
  role: string;
}

/** The admin page: every user and their role. Route: 'admin', admins only (task 13). */
@Component({
  selector: 'app-admin',
  template: `
    <h1>Admin</h1>
    <!-- TODO(task 13): the error in an element with role="alert", then a
         list of users(): each user's email and role. -->
  `,
})
export class Admin {
  private api = inject(Api);
  protected users = signal<AdminUser[]>([]);
  protected error = signal<string | null>(null);

  constructor() {
    // TODO(task 13): GET /admin/users into `users`; on an ApiError (such as a
    //   403 for a passenger who reached it), set `error` to its message.
  }
}
