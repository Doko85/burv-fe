import { createFeature } from '@ngrx/store';

import { reducer } from './gestione-atto.reducers';

export const feature = createFeature({
 name: 'gestione-atto',
 reducer,
});

export const { selectMateria, selectTypes } = feature;

export const effects = [];
