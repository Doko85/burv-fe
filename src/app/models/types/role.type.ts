export type RoleType = 'NEW_SUPERUSER' | 'NEW_AMMINISTRATORE' | 'NEW_AMM_FIRMA' | 'NEW_FIRMA' | 'NEW_INSERZIONISTA';

export type Role = {
  description?: string;
  code: RoleType;
  functionalities: string[];
  defaultPage?: string;
  idEnte?: number;
};
