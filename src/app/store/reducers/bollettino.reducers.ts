import { createReducer, on } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { BollettinoState } from '@store/states/bollettino.state';

const INIT_STATE: BollettinoState = {
  bollettiniDaFirmare: undefined,
  tipologiaBollettino: undefined,
  sottoTipoBollettino: undefined,
};

export const bollettinoReducers = createReducer(
  INIT_STATE,
  on(BollettinoActions.getBollettiniDaFirmareSuccess, (state, { bollettiniDaFirmare }) => ({ ...state, bollettiniDaFirmare })),
  on(BollettinoActions.getTipologiaBollettinoSuccess, (state, { tipologiaBollettino }) => ({ ...state, tipologiaBollettino })),
  on(BollettinoActions.getSottoTipoBollettinoSuccess, (state, { sottoTipoBollettino }) => ({ ...state, sottoTipoBollettino })),
);
