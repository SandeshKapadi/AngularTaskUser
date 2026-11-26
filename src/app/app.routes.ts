import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { Role } from './core/models/role';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'summary',
    canActivate: [authGuard, roleGuard],
    data: { role: Role.Admin },
    loadComponent: () => import('./pages/summary/summary').then((m) => m.Summary),
  },
  { path: '**', redirectTo: 'login' },
];
