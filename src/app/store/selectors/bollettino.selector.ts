import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { createSelector } from '@ngrx/store';
import { AppState } from '@store/states/app.state';
import { BollettinoState } from '@store/states/bollettino.state';

const bollettinoState = (state: AppState): BollettinoState => state.bollettino;
export const selectBollettiniDaFirmare = createSelector(
  bollettinoState,
  (state: BollettinoState): GridData<BollettinoDaFirmare> | undefined => state.bollettiniDaFirmare,
);
export const selectTipologiaBollettino = createSelector(bollettinoState, (state: BollettinoState): ListItem[] | undefined => state.tipologiaBollettino);
export const selectsottoTipoBollettino = createSelector(bollettinoState, (state: BollettinoState): ListItem[] | undefined => state.sottoTipoBollettino);
