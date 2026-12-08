import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../api';

/** The sign-up page. Route: 'signup' (task 7). */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-signup',
  template: `
    <h1>Sign up</h1>
    <form [formGroup]="form" (ngSubmit)="signUp()">
      <label for="email">Email</label>
      <input id="email" type="email" formControlName="email" autocomplete="username" />
      <label for="password">Password (10 or more characters)</label>
      <input id="password" type="password" formControlName="password" autocomplete="new-password" />
      <button type="submit">Sign up</button>
    </form>
    @if (message(); as text) {
      <p role="alert">{{ text }}</p>
    }
  `,
})
export class Signup {
  private api = inject(Api);
  protected message = signal<string | null>(null);
  protected form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
  });

  signUp(): void {
    // TODO(task 7): POST /auth/signup with the form's values through Api. On
    //   success, tell the passenger to open the link in the email; on an
    //   ApiError (such as 409), show its message.
    throw new Error('TODO(task 7): sign up');
  }
}
