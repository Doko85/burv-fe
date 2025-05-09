import { RoleType } from './types/role.type';

export const Roles: Record<RoleType, RoleType> = {
  NEW_SUPERUSER: 'NEW_SUPERUSER',
  NEW_AMMINISTRATORE: 'NEW_AMMINISTRATORE',
  NEW_AMM_FIRMA: 'NEW_AMM_FIRMA',
  NEW_FIRMA: 'NEW_FIRMA',
  NEW_INSERZIONISTA: 'NEW_INSERZIONISTA',
} as const;
