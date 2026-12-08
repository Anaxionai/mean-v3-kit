import { Component, inject, input, signal } from '@angular/core';
import { Api } from '../../api';

/** The page the email's link opens: /verify?token=... (task 7). */
@Component({
  selector: 'app-verify',
  template: `
    <h1>Verify your email</h1>
    <button type="button" (click)="verify()">Verify email</button>
    @if (message(); as text) {
      <p role="alert">{{ text }}</p>
    }
  `,
})
export class Verify {
  private api = inject(Api);
  /** The URL's ?token=, through withComponentInputBinding(). */
  token = input<string>();
  protected message = signal<string | null>(null);

  verify(): void {
    // TODO(task 7): POST /auth/verify with { token: this.token() }. It answers
    //   204 with no body, which gives null. On success say the email is
    //   verified; on an ApiError (400) show its message.
    throw new Error('TODO(task 7): verify the email');
  }
}
