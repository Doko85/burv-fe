import { createReducer, on } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { AttoState } from '@store/states/atto.state';

const INIT_STATE: AttoState = {
  storicoAtto: undefined,
  tariffario: undefined,
};

export const attoReducers = createReducer(
  INIT_STATE,
  on(AttoActions.getStoricoAttoSuccess, (state, { storicoAtto }) => ({ ...state, storicoAtto })),
  on(AttoActions.getCercaAttoSuccess, (state, { cercaAtto }) => ({ ...state, cercaAtto })),
  on(AttoActions.getTariffarioSuccess, (state, { tariffario }) => ({ ...state, tariffario })),
);
