import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { User } from '@models/types/user.type';

export type AccountState = {
  user?: User | undefined;
  menu: MenuItem[];
};
