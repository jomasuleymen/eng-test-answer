import { JwtPayload, UserRole } from '../types/jwt-payload.interface';

export function isAdmin(user: JwtPayload): boolean {
  return user.role === UserRole.Admin;
}

export function isNikita(user: JwtPayload): boolean {
  return user.role === UserRole.Nikita;
}
