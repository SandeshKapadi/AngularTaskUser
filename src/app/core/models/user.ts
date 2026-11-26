import { Role } from './role';

export interface User {
  username: string;
  password: string;
  role: Role;
}

export interface AuthUser {
  username: string;
  role: Role;
}
