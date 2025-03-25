import { Roles } from "@models/roles";
import { createReducer } from "@ngrx/store";
import { AccountState } from "@store/states/account.state";

const INIT_STATE: AccountState = {
    user: {
        roles: [Roles.NEW_AMMINISTRATORE],
        username: '',
        email: ''
    }
}

export const accountReducers = createReducer(
    INIT_STATE,
)