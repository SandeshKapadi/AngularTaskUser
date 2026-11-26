import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Role } from '../models/role';
import { Auth } from '../services/auth';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(Auth);

  // Determine the required role from route data, defaulting to Role.Admin if not specified
  const requiredRole = (route.data?.['role'] as Role) ?? Role.Admin;

  // Check if the user is authenticated and has the required role
  if (auth.getCurrentUser()?.role === requiredRole) return true;
  return inject(Router).createUrlTree(['/home']);
};
