import { Role } from './role.type';

export type User = {
  fiscalNumber: string;
  name: string;
  surname: string;
  email: string;
  roles: Role[];
  codiceEnte?: string;
  isEnteEsterno: boolean;
  tipoEnte?: number;
};
