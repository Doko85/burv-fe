import { ActionReducerMap } from '@ngrx/store';
import { StoreDevtoolsConfig } from '@ngrx/store-devtools';
import { AppState } from '@store/states/app.state';
import { accountReducers } from './reducers/account.reducers';
import { systemReducers } from './reducers/system.reducers';
import { Type } from '@angular/core';
import { AccountEffects } from './effects/account.effects';

export const reducers: ActionReducerMap<AppState> = {
    account: accountReducers,
    system: systemReducers
}

export const effects: Array<Type<unknown>> = [
    AccountEffects
]

export const devtoolsConfig: StoreDevtoolsConfig = {
    maxAge: 25
}