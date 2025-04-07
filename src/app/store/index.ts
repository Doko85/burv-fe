import { ActionReducerMap } from '@ngrx/store';
import { StoreDevtoolsConfig } from '@ngrx/store-devtools';
import { AppState } from '@store/states/app.state';

import { Type } from '@angular/core';

import { AccountEffects } from './effects/account.effects';
import { accountReducers } from './reducers/account.reducers';
import { systemReducers } from './reducers/system.reducers';

export const reducers: ActionReducerMap<AppState> = {
  account: accountReducers,
  system: systemReducers,
};

export const effects: Type<unknown>[] = [AccountEffects];

export const devtoolsConfig: StoreDevtoolsConfig = {
  maxAge: 25,
};
