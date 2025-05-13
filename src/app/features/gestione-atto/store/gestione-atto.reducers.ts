import { createReducer, on } from '@ngrx/store';

import { GestioneAttoActions } from './gestione-atto.actions';
import { GestioneAttoState } from './gestione-atto.state';

const INIT_STATE: GestioneAttoState = {
  atto_integrale: [],
  materia: [],
  sottoscrivente: [],
  types: [],
  tipo_concorso: [],
  codice_fatturazione: [],
  tipo_pagamento: [],
  estratto_concorso: [],
  formula_iniziale: undefined,
  formula_finale: undefined,
};

export const reducer = createReducer(
  INIT_STATE,
  on(GestioneAttoActions.getTypesSuccess, (state: GestioneAttoState, { types }): GestioneAttoState => ({ ...state, types })),
  on(GestioneAttoActions.getMateriaSuccess, (state: GestioneAttoState, { materia }): GestioneAttoState => ({ ...state, materia })),
  on(GestioneAttoActions.getAttoIntegraleSuccess, (state: GestioneAttoState, { atto_integrale }): GestioneAttoState => ({ ...state, atto_integrale })),
  on(GestioneAttoActions.getSottoscriventeSuccess, (state: GestioneAttoState, { sottoscrivente }): GestioneAttoState => ({ ...state, sottoscrivente })),
  on(GestioneAttoActions.getTipoConcorsoSuccess, (state: GestioneAttoState, { tipo_concorso }): GestioneAttoState => ({ ...state, tipo_concorso })),
  on(
    GestioneAttoActions.getCodiceFatturazioneSuccess,
    (state: GestioneAttoState, { codice_fatturazione }): GestioneAttoState => ({ ...state, codice_fatturazione }),
  ),
  on(GestioneAttoActions.getTipoPagamentoSuccess, (state: GestioneAttoState, { tipo_pagamento }): GestioneAttoState => ({ ...state, tipo_pagamento })),
  on(GestioneAttoActions.getEstrattoConcorsoSuccess, (state: GestioneAttoState, { estratto_concorso }): GestioneAttoState => ({ ...state, estratto_concorso })),
  on(GestioneAttoActions.getFormulaInizialeSuccess, (state: GestioneAttoState, { formula_iniziale }): GestioneAttoState => ({ ...state, formula_iniziale })),
  on(GestioneAttoActions.getFormulaFinaleSuccess, (state: GestioneAttoState, { formula_finale }): GestioneAttoState => ({ ...state, formula_finale })),
);
