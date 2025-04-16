import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Role } from '@models/types/role.type';
import { User } from '@models/types/user.type';

export type AccountState = {
  user?: User | undefined;
  selectedRole?: Role | undefined;
  menu: MenuItem[];
};
