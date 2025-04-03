import { createFeature } from '@ngrx/store';

import { GestioneAttoEffects } from './gestione-atto.effects';
import { reducer } from './gestione-atto.reducers';

export const feature = createFeature({
  name: 'gestione-atto',
  reducer,
});

export const { selectMateria, selectTypes, selectAtto_integrale, selectSottoscrivente } = feature;

export const effects = [GestioneAttoEffects];
