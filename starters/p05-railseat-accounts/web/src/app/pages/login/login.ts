import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../auth/auth';

/** The sign-in page. Route: 'login' (task 9). */
@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  /** The message under the form, or null. */
  protected message = signal<string | null>(null);
  protected form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  // TODO(task 9): start `message` with "Please sign in again." when
  //   auth.expired() is true.
  // TODO(task 15): the address of the API's /auth/google/login
  //   (environment.apiUrl + '/auth/google/login'), for the Google link.

  signIn(): void {
    // TODO(task 9): auth.login(email, password).subscribe(...): success opens
    //   My bookings (router.navigate); a 401 shows "Wrong email or password".
    throw new Error('TODO(task 9): sign in');
  }
}
