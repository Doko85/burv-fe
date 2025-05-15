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
  selectAtto_id,
} = feature;

export const effects = [GestioneAttoEffects];
