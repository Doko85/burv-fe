import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { GetBollettiniAssociabiliResponse } from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import { GetCopertinaResponse, GetGalleryResponse } from '@features/bollettino/creazione-bollettino/models/get-copertina-models';
import { SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { BollettinoDetailResponse, BollettinoHistoryResponse, BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { createSelector } from '@ngrx/store';
import { AppState } from '@store/states/app.state';
import { BollettinoState } from '@store/states/bollettino.state';

const bollettinoState = (state: AppState): BollettinoState => state.bollettino;
export const selectBollettino = createSelector(bollettinoState, (state: BollettinoState): BollettinoDetailResponse | undefined => state.bollettino);
export const selectBollettiniDaFirmare = createSelector(
  bollettinoState,
  (state: BollettinoState): GridData<BollettinoDaFirmare> | undefined => state.bollettiniDaFirmare,
);
export const selectTipologiaBollettino = createSelector(
  bollettinoState,
  (state: BollettinoState): TipologiaBollettino[] | undefined => state.tipologiaBollettino,
);
export const selectsottoTipoBollettino = createSelector(
  bollettinoState,
  (state: BollettinoState): SottoTipologiaBollettino[] | undefined => state.sottoTipoBollettino,
);
export const selectCopertinaBollettino = createSelector(
  bollettinoState,
  (state: BollettinoState): GetCopertinaResponse[] | undefined => state.copertinaBollettino,
);
export const selectBollettiniAssociabili = createSelector(
  bollettinoState,
  (state: BollettinoState): GetBollettiniAssociabiliResponse[] | undefined => state.bollettiniAssociabili,
);
export const selectBollettinoNewNumero = createSelector(bollettinoState, (state: BollettinoState): string | undefined => state.newNumeroBollettino);
export const SaveBollettino = createSelector(bollettinoState, (state: BollettinoState): SaveBollettinoResponse | undefined => state.saveBollettinoResponse);
export const selectGetGallery = createSelector(bollettinoState, (state: BollettinoState): GridData<GetGalleryResponse> | undefined => state.getGalleryResponse);
export const selectAttiAssociabili = createSelector(bollettinoState, (state: BollettinoState): GridData<AttoAssociabile> | undefined => state.attiAssociabili);
export const selectTipologiaAtti = createSelector(bollettinoState, (state: BollettinoState): ListItem[] | undefined => state.tipologiaAtti);
export const selectRicercaBollettini = createSelector(
  bollettinoState,
  (state: BollettinoState): GridData<BollettinoResponse> | undefined => state.ricercaBollettini,
);
export const selectStatiBollettino = createSelector(bollettinoState, (state: BollettinoState): ListItem[] | undefined => state.statiBollettino);
export const selectActionExecutedBollettino = createSelector(bollettinoState, (state: BollettinoState): boolean => state.actionExecuted);
export const selectHistoryBollettino = createSelector(bollettinoState, (state: BollettinoState): BollettinoHistoryResponse[] | undefined => state.history);
export const selectAttiAssociatiBollettino = createSelector(
  bollettinoState,
  (state: BollettinoState): AttoAssociabile[] | undefined => state.bollettino?.lst_atti,
);
