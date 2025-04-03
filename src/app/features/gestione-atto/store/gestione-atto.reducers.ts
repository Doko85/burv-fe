import { createReducer, on } from '@ngrx/store';

import { GestioneAttoActions } from './gestione-atto.actions';
import { GestioneAttoState } from './gestione-atto.state';

const INIT_STATE: GestioneAttoState = {
  atto_integrale: [],
  materia: [],
  sottoscrivente: [],
  types: [],
};

export const reducer = createReducer(
  INIT_STATE,
  on(GestioneAttoActions.getTypesSuccess, (state: GestioneAttoState, { types }): GestioneAttoState => ({ ...state, types })),
  on(GestioneAttoActions.getMateriaSuccess, (state: GestioneAttoState, { materia }): GestioneAttoState => ({ ...state, materia })),
  on(GestioneAttoActions.getAttoIntegraleSuccess, (state: GestioneAttoState, { atto_integrale }): GestioneAttoState => ({ ...state, atto_integrale })),
  on(GestioneAttoActions.getSottoscriventeSuccess, (state: GestioneAttoState, { sottoscrivente }): GestioneAttoState => ({ ...state, sottoscrivente })),
);
