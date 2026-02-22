export enum UserRole {
  User = 'user',
  Admin = 'admin',
  Nikita = 'nikita',
}

export enum Username {
  Admin = 'admin',
  Nikita = 'Никита',
}

export interface JwtPayload {
  sub: string;
  role: UserRole;
}
