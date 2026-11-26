import { Role } from '../models/role';
import { User } from '../models/user';

export const AUTH_STORAGE_KEYS = {
  users: 'users',
  session: 'currentUser',
} as const;

export const DEFAULT_USERS: User[] = [
  {
    username: 'user1@localhost',
    password: 'user1@12345678',
    role: Role.Member,
  },
  {
    username: 'user2@localhost',
    password: 'user2@12345678',
    role: Role.Member,
  },
  {
    username: 'admin1@localhost',
    password: 'admin1@87651234',
    role: Role.Admin,
  },
];
