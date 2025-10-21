import { createReducer, on } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { AttoState } from '@store/states/atto.state';

const INIT_STATE: AttoState = {
  history: undefined,
  tariffario: undefined,
  act_attachments: undefined,
  enti_autocomplete: {},
  strutture_autocomplete: {},
  atto: undefined,
  actionExecuted: undefined,
};

export const attoReducers = createReducer(
  INIT_STATE,
  on(AttoActions.resetCercaAtto, (state) => ({ ...state, cercaAtto: { values: [], totalCount: 0 } })),
  on(AttoActions.getCercaAttoSuccess, (state, { cercaAtto }) => ({ ...state, cercaAtto })),
  on(AttoActions.getAttoByIdSuccess, (state, { atto }) => ({ ...state, atto })),
  on(AttoActions.getTariffarioSuccess, (state, { tariffario }) => ({ ...state, tariffario })),
  on(AttoActions.viewActHistorySuccess, (state, { history }) => ({ ...state, history })),
  on(AttoActions.setActionExecuted, (state, { actionExecuted }) => ({ ...state, actionExecuted })),
  on(AttoActions.getActAttachemntsSuccess, (state, { act_attachments }) => ({ ...state, act_attachments })),
  on(AttoActions.getEntiAutocompleteSuccess, (state, { enti_autocomplete }) => ({
    ...state,
    enti_autocomplete: {
      ...state.enti_autocomplete,
      ...enti_autocomplete,
    },
  })),
  on(AttoActions.getStruttureAutocompleteSuccess, (state, { strutture_autocomplete }) => ({
    ...state,
    strutture_autocomplete: {
      ...state.strutture_autocomplete,
      ...strutture_autocomplete,
    },
  })),
);
