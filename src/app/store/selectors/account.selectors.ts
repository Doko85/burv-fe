import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Role } from '@models/types/role.type';
import { User } from '@models/types/user.type';
import { createSelector } from '@ngrx/store';
import { AccountState } from '@store/states/account.state';
import { AppState } from '@store/states/app.state';

const accountState = (state: AppState): AccountState => state.account;
export const selectUser = createSelector(accountState, (state: AccountState): User | undefined => state.user);
export const selectUserMenu = createSelector(accountState, (state: AccountState): MenuItem[] => state.menu);
export const selectUserRole = createSelector(accountState, (state: AccountState): Role | undefined => state?.selectedRole);
