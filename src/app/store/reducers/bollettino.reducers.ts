import { createReducer, on } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { BollettinoState } from '@store/states/bollettino.state';

const INIT_STATE: BollettinoState = {
  bollettiniDaFirmare: undefined,
  tipologiaBollettino: undefined,
  sottoTipoBollettino: undefined,
  copertinaBollettino: undefined,
  saveBollettinoResponse: undefined,
  newNumeroBollettino: undefined,
  bollettiniAssociabili: undefined,
  attiAssociabili: undefined,
  tipologiaAtti: undefined,
  ricercaBollettini: undefined,
  statiBollettino: undefined,
  bollettino: undefined,
  actionExecuted: false,
};

export const bollettinoReducers = createReducer(
  INIT_STATE,
  on(BollettinoActions.getBollettinoDetailsSuccess, (state, { bollettino }) => ({ ...state, bollettino })),
  on(BollettinoActions.getBollettiniDaFirmareSuccess, (state, { bollettiniDaFirmare }) => ({ ...state, bollettiniDaFirmare })),
  on(BollettinoActions.getTipologiaBollettinoSuccess, (state, { tipologiaBollettino }) => ({ ...state, tipologiaBollettino })),
  on(BollettinoActions.getSottoTipoBollettinoSuccess, (state, { sottoTipoBollettino }) => ({ ...state, sottoTipoBollettino })),
  on(BollettinoActions.getCopertinaBollettinoSuccess, (state, { copertinaBollettino }) => ({ ...state, copertinaBollettino })),
  on(BollettinoActions.getBollettiniAssociabiliSuccess, (state, { bollettiniAssociabili }) => ({ ...state, bollettiniAssociabili })),
  on(BollettinoActions.getBollettinoNewNumeroSuccess, (state, { newNumeroBollettino }) => ({ ...state, newNumeroBollettino })),
  on(BollettinoActions.saveBollettinoSuccess, (state, { saveBollettinoResponse }) => ({ ...state, saveBollettinoResponse })),
  on(BollettinoActions.getGallerySuccess, (state, { getGalleryResponse }) => ({ ...state, getGalleryResponse })),
  on(BollettinoActions.getAttiAssociabiliSuccess, (state, { attiAssociabili }) => ({ ...state, attiAssociabili })),
  on(BollettinoActions.getTipoAttoAssociabiliSuccess, (state, { tipologiaAtti }) => ({ ...state, tipologiaAtti })),
  on(BollettinoActions.getRicercaBollettiniSuccess, (state, { ricercaBollettini }) => ({ ...state, ricercaBollettini })),
  on(BollettinoActions.resetRicercaBollettini, (state) => ({ ...state, ricercaBollettini: undefined })),
  on(BollettinoActions.getStatiBollettinoSuccess, (state, { statiBollettino }) => ({ ...state, statiBollettino })),
  on(BollettinoActions.updateStatusSuccess, (state) => ({ ...state, actionExecuted: true })),
  on(BollettinoActions.resetActionExecuted, (state) => ({ ...state, actionExecuted: false })),
  on(BollettinoActions.getBollettinoHistorySuccess, (state, { history }) => ({ ...state, history })),
  on(BollettinoActions.associaAttiSuccess, (state, { atti }) => ({ ...state, bollettino: { ...state.bollettino!, lst_atti: atti } })),
);
