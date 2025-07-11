import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Role } from '@models/types/role.type';
import { User } from '@models/types/user.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AccountActions = createActionGroup({
  source: 'Account',
  events: {
    GetProfile: emptyProps(),
    GetProfileSuccess: props<{ user: User }>(),
    SetSelectedRole: props<{ selectedRole: Role }>(),
    GetMenu: emptyProps(),
    GetMenuSuccess: props<{ menu: MenuItem[] }>(),
    Logout: emptyProps(),
    LogoutSuccess: emptyProps(),
  },
});
