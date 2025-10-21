import { ActionReducerMap } from '@ngrx/store';
import { StoreDevtoolsConfig } from '@ngrx/store-devtools';
import { AppState } from '@store/states/app.state';

import { Type } from '@angular/core';

import { localStorageSync } from 'ngrx-store-localstorage';

import { AccountEffects } from './effects/account.effects';
import { AttoEffects } from './effects/atto.effects';
import { BollettinoActionsEffects } from './effects/bollettino-actions.effects';
import { BollettinoEffects } from './effects/bollettino.effects';
import { SystemEffects } from './effects/system.effects';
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

export const effects: Type<unknown>[] = [AccountEffects, AttoEffects, BollettinoEffects, BollettinoActionsEffects, SystemEffects];

export const devtoolsConfig: StoreDevtoolsConfig = {
  maxAge: 25,
};

export const metaReducers = [
  localStorageSync({
    keys: [
      {
        account: ['user', 'selectedRole', 'menu'],
      },
      {
        bollettino: ['tipologiaBollettino', 'statiBollettino'],
      },
      {
        'gestione-atto': ['materia', 'atto_integrale', 'prefisso_strutture', 'types', 'tipologie_enti'],
      },
    ],
    storage: window.sessionStorage,
    rehydrate: true,
  }),
];
