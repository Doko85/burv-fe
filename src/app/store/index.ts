import { ActionReducerMap } from '@ngrx/store';
import { StoreDevtoolsConfig } from '@ngrx/store-devtools';
import { AppState } from '@store/states/app.state';

import { Type } from '@angular/core';

import { AccountEffects } from './effects/account.effects';
import { AttoEffects } from './effects/atto.effects';
import { BollettinoEffects } from './effects/bollettino.effects';
import { accountReducers } from './reducers/account.reducers';
import { attoReducers } from './reducers/atto.reducers';
import { bollettinoReducers } from './reducers/bollettino.reducers';
import { systemReducers } from './reducers/system.reducers';

export const reducers: ActionReducerMap<AppState> = {
  account: accountReducers,
  bollettino: bollettinoReducers,
  atto: attoReducers,
  system: systemReducers,
};

export const effects: Type<unknown>[] = [AccountEffects, AttoEffects, BollettinoEffects];

export const devtoolsConfig: StoreDevtoolsConfig = {
  maxAge: 25,
};
