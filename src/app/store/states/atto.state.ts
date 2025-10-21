import { AllegatiAtto } from '@features/gestione-atto/models/allegati-atto.type';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { ActionExecuted } from '@models/types/action-executed.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';

export type AttoState = {
  history?: StoricoAtto[] | undefined;
  cercaAtto?: GridData<AttoResponse> | undefined;
  tariffario?: TariffarioGenericoAtto | undefined;
  actionExecuted?: ActionExecuted;
  act_attachments?: AllegatiAtto[];
  enti_autocomplete: Record<string, Record<string, ListItem[]>>;
  strutture_autocomplete: Record<string, ListItem[]>;
  atto?: AttoDetail | undefined;
};
