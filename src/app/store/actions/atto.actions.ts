import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { createActionGroup, props } from '@ngrx/store';

export const AttoActions = createActionGroup({
  source: 'Atto',
  events: {
    GetStoricoAtto: props<ConsultaStoricoRequest>(),
    GetStoricoAttoSuccess: props<{ storicoAtto: GridData<StoricoAtto> }>(),
  },
});
