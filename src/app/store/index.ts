import {ActionReducerMap} from '@ngrx/store';
import {StoreDevtoolsConfig} from '@ngrx/store-devtools';
import { AppState } from '@store/states/app.state';

// export const reducers: ActionReducerMap<AppState> = {
//     system: systemReducers
// } 

export const effects: Array<any>=[

]

export const devtoolsConfig: StoreDevtoolsConfig = {
    maxAge: 25
}