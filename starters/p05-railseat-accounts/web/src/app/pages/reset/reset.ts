import { Component, inject, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../api';

/**
 * The password reset page (task 10). Without ?token it asks for the email;
 * with one (the emailed link), for the new password.
 */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reset',
  template: `
    <h1>Reset your password</h1>
    <!-- TODO(task 10): show the new-password form only when token() is set,
         and the email form only when it is not (@if ... @else). -->
    <label for="email">Email</label>
    <input id="email" type="email" [formControl]="email" autocomplete="username" />
    <button type="button" (click)="sendLink()">Send link</button>
    <label for="password">New password (10 or more characters)</label>
    <input id="password" type="password" [formControl]="password" autocomplete="new-password" />
    <button type="button" (click)="setPassword()">Set password</button>
    @if (message(); as text) {
      <p role="alert">{{ text }}</p>
    }
  `,
})
export class Reset {
  private api = inject(Api);
  /** The URL's ?token=, through withComponentInputBinding(). */
  token = input<string>();
  protected message = signal<string | null>(null);
  protected email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });
  protected password = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] });

  sendLink(): void {
    // TODO(task 10): POST /auth/forgot { email } and show the API's message,
    //   the same for every email.
    throw new Error('TODO(task 10): ask for a reset link');
  }

  setPassword(): void {
    // TODO(task 10): POST /auth/reset { token, password }. A 204 means done;
    //   a 400 shows "This link is invalid or has expired."
    throw new Error('TODO(task 10): set the new password');
  }
}
