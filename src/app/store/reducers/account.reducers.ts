import { createReducer, on } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { AccountState } from '@store/states/account.state';

const INIT_STATE: AccountState = {
  user: undefined,
  menu: [],
};

export const accountReducers = createReducer(
  INIT_STATE,
  on(AccountActions.getProfileSuccess, (state: AccountState, { user }) => ({ ...state, user })),
  on(AccountActions.getMenuSuccess, (state: AccountState, { menu }) => ({ ...state, menu })),
);
