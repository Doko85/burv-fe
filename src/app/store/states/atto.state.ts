import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';

export type AttoState = {
  history?: GridData<StoricoAtto> | undefined;
  cercaAtto?: GridData<AttoResponse> | undefined;
  tariffario?: TariffarioGenericoAtto | undefined;
  actionExecuted?: boolean;
};
