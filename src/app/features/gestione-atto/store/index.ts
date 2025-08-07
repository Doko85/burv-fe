import { createFeature } from '@ngrx/store';

import { GestioneAttoEffects } from './gestione-atto.effects';
import { reducer } from './gestione-atto.reducers';

export const feature = createFeature({
  name: 'gestione-atto',
  reducer,
});

export const {
  selectMateria,
  selectTypes,
  selectAtto_integrale,
  selectSottoscrivente,
  selectTipo_concorso,
  selectCodice_fatturazione,
  selectTipo_pagamento,
  selectEstratto_concorso,
  selectFormule,
  selectAzione,
  selectAtto_id,
  selectStrutture,
  selectPrefisso_strutture,
  selectSottotipo,
  selectEnte_utente,
  selectTipologie_enti,
  selectEnti_autore,
  selectStati_atto,
  selectEnti_inserzionista,
  selectTariffario_atto,
  selectRifiuta_atto,
  selectAct_number_valid,
  selectOperazioni_atto,
  selectEnti,
} = feature;

export const effects = [GestioneAttoEffects];
