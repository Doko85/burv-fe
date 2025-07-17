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
  formule: [],
  azione: undefined,
  atto_id: undefined,
  strutture: [],
  prefisso_strutture: [],
  sottotipo: [],
  ente_utente: undefined,
  tipologie_enti: [],
  enti_autore: [],
  stati_atto: [],
  enti_inserzionista: {},
  tariffario_atto: undefined,
  rifiuta_atto: undefined,
  act_number_valid: false,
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
  on(GestioneAttoActions.getFormuleSuccess, (state: GestioneAttoState, { formule }): GestioneAttoState => ({ ...state, formule })),
  on(GestioneAttoActions.getAzioneSuccess, (state: GestioneAttoState, { azione }): GestioneAttoState => ({ ...state, azione })),
  on(GestioneAttoActions.saveAttoSuccess, (state: GestioneAttoState, { atto_id }) => ({ ...state, atto_id })),
  on(GestioneAttoActions.getStruttureSuccess, (state: GestioneAttoState, { strutture }) => ({ ...state, strutture })),
  on(GestioneAttoActions.getPrefissoStruttureSuccess, (state: GestioneAttoState, { prefisso_strutture }) => ({ ...state, prefisso_strutture })),
  on(GestioneAttoActions.getSottotipoSuccess, (state: GestioneAttoState, { sottotipo }) => ({ ...state, sottotipo })),
  on(GestioneAttoActions.getEnteUtenteSuccess, (state: GestioneAttoState, { ente_utente }) => ({ ...state, ente_utente })),
  on(GestioneAttoActions.getTipologieEntiSuccess, (state: GestioneAttoState, { tipologie_enti }) => ({ ...state, tipologie_enti })),
  on(GestioneAttoActions.getEnteAutoreSuccess, (state: GestioneAttoState, { enti_autore }) => ({ ...state, enti_autore })),
  on(GestioneAttoActions.getStatiAttoSuccess, (state: GestioneAttoState, { stati_atto }) => ({ ...state, stati_atto })),
  on(GestioneAttoActions.getAllEntiInserzionistaSuccess, (state: GestioneAttoState, { enti_inserzionista }) => ({ ...state, enti_inserzionista })),
  on(GestioneAttoActions.getTariffarioAttoSuccess, (state: GestioneAttoState, { tariffario_atto }) => ({ ...state, tariffario_atto })),
  on(GestioneAttoActions.getRifiutaAttoSuccess, (state: GestioneAttoState, { rifiuta_atto }) => ({ ...state, rifiuta_atto })),
  on(GestioneAttoActions.checkActNumberIsValid, (state: GestioneAttoState, { act_number_valid }) => ({ ...state, act_number_valid })),
);
