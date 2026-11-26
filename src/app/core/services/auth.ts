import { Injectable, signal } from '@angular/core';
import { AuthUser, User } from '../models/user';
import { Role } from '../models/role';
import { Storage } from './storage';
import { AUTH_STORAGE_KEYS, DEFAULT_USERS } from '../constants/auth.constants';

@Injectable({ providedIn: 'root' })
export class Auth {
  readonly currentUser = signal<AuthUser | null>(null);

  // Initialize the Auth service and set up the current user from session storage
  constructor(private storage: Storage) {
    this.initializeUsers();
    this.currentUser.set(this.readSession());
  }

// Initialize default users in storage if they don't already exist
  private initializeUsers(): void {
    if (!this.storage.get<User[]>(AUTH_STORAGE_KEYS.users)) {
      this.storage.set<User[]>(AUTH_STORAGE_KEYS.users, DEFAULT_USERS);
    }
  }

  private readSession(): AuthUser | null {
    return this.storage.get<AuthUser>(AUTH_STORAGE_KEYS.session);
  }

  login(username: string, password: string): boolean {
    const users = this.storage.get<User[]>(AUTH_STORAGE_KEYS.users) ?? [];
    const user = users.find((item) => item.username === username.trim() && item.password === password);
    if (!user) return false;

    const authUser: AuthUser = { username: user.username, role: user.role };
    this.storage.set(AUTH_STORAGE_KEYS.session, authUser);
    this.currentUser.set(authUser);
    return true;
  }

  authenticate(username: string, password: string): boolean {
    return this.login(username, password);
  }

  logout(): void {
    this.storage.remove(AUTH_STORAGE_KEYS.session);
    this.currentUser.set(null);
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser();
  }

  isAuthenticated(): boolean {
    return this.currentUser() !== null;
  }

  hasRole(role: Role): boolean {
    return this.currentUser()?.role === role;
  }
}
