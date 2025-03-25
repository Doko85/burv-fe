import { createSelector } from "@ngrx/store";
import { AccountState } from "@store/states/account.state";
import { AppState } from "@store/states/app.state";

const accountState = (state: AppState): AccountState => state.account;
export const selectUser = createSelector(accountState, (state: AccountState) => state.user);
export const selectUserRoles = createSelector(selectUser, (state) => state.roles);