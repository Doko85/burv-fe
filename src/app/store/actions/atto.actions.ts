import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AttoActions = createActionGroup({
  source: 'Atto',
  events: {
    GetStoricoAtto: props<ConsultaStoricoRequest>(),
    GetStoricoAttoSuccess: props<{ storicoAtto: GridData<StoricoAtto> }>(),
    GetCercaAtto: props<CercaAttoRequest>(),
    GetCercaAttoSuccess: props<{ cercaAtto: GridData<AttoResponse> }>(),
    GetTariffario: emptyProps(),
    GetTariffarioSuccess: props<{ tariffario: TariffarioGenericoAtto }>(),
  },
});
