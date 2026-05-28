import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

// Роли системы (как строковые константы).
export type RoleName = 'ADMIN' | 'MANAGER' | 'ACCOUNTANT' | 'HR' | 'OPERATOR';

export const Roles = (...roles: RoleName[]) => SetMetadata(ROLES_KEY, roles);

