import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';

export type AttoState = {
  storicoAtto?: GridData<StoricoAtto> | undefined;
};
