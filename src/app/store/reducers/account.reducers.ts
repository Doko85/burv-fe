import { createReducer, on } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { AccountState } from '@store/states/account.state';

const INIT_STATE: AccountState = {
  user: undefined,
  selectedRole: undefined,
  menu: [],
};

export const accountReducers = createReducer(
  INIT_STATE,
  on(AccountActions.getProfileSuccess, (state: AccountState, { user }) => {
    return { ...state, user, selectedRole: state.selectedRole ?? user.roles[0] ?? null };
  }),
  on(AccountActions.setSelectedRole, (state: AccountState, { selectedRole }) => ({ ...state, selectedRole })),
  on(AccountActions.getMenuSuccess, (state: AccountState, { menu }) => ({ ...state, menu })),
  on(AccountActions.logout, () => INIT_STATE),
);
