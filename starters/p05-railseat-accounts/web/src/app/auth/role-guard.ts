import { CanActivateFn } from '@angular/router';

/**
 * A route guard for the roles that may open a page, such as
 * canActivate: [roleGuard(['admin'])]. It only decides which page the
 * browser shows: the API is still the real guard.
 *
 * TODO(task 13): return a CanActivateFn that reads inject(Auth).user():
 * no user gives router.createUrlTree(['/login']); a role not in `roles`
 * gives the URL tree of '/forbidden'; else true.
 */
export function roleGuard(roles: string[]): CanActivateFn {
  throw new Error(`TODO(task 13): guard a route for ${roles.join(', ')}`);
}
