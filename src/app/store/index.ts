// import {ActionReducerMap} from '@ngrx/store';
import { Type } from '@angular/core';
import { StoreDevtoolsConfig } from '@ngrx/store-devtools';
// import { AppState } from '@store/states/app.state';

// export const reducers: ActionReducerMap<AppState> = {
//     system: systemReducers
// }

export const effects: Type<unknown>[] = [];

export const devtoolsConfig: StoreDevtoolsConfig = {
  maxAge: 25,
};
