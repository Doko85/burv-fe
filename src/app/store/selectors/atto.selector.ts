import { AllegatiAtto } from '@features/gestione-atto/models/allegati-atto.type';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';
import { createSelector } from '@ngrx/store';
import { AppState } from '@store/states/app.state';
import { AttoState } from '@store/states/atto.state';

const attoState = (state: AppState): AttoState => state.atto;
export const selectActHistory = createSelector(attoState, (state: AttoState): StoricoAtto[] | undefined => state.history);
export const selectCercaAtto = createSelector(attoState, (state: AttoState): GridData<AttoResponse> | undefined => state.cercaAtto);
export const selectAttoDetails = createSelector(attoState, (state: AttoState): AttoDetail | undefined => state.atto);
export const selectTariffario = createSelector(attoState, (state: AttoState): TariffarioGenericoAtto | undefined => state.tariffario);
export const selectActionExecuted = createSelector(attoState, (state: AttoState): boolean | undefined => state.actionExecuted);
export const selectActAttachments = createSelector(attoState, (state: AttoState): AllegatiAtto[] | undefined => state.act_attachments);
export const selectEntiAutocomplete = (context: string) => createSelector(attoState, (state) => state.enti_autocomplete[context] ?? {});
export const selectStruttureAutocomplete = (context: string) => createSelector(attoState, (state) => state.strutture_autocomplete[context] ?? {});
