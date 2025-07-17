import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const BollettinoActions = createActionGroup({
  source: 'Bollettino',
  events: {
    GetBollettiniDaFirmare: props<BollettinoDaFirmareRequest>(),
    GetBollettiniDaFirmareSuccess: props<{ bollettiniDaFirmare: GridData<BollettinoDaFirmare> }>(),
    GetTipologiaBollettino: emptyProps(),
    GetTipologiaBollettinoSuccess: props<{ tipologiaBollettino: ListItem[] }>(),
    GetSottoTipoBollettino: props<{ idTipoBollettino: number }>(),
    GetSottoTipoBollettinoSuccess: props<{ sottoTipoBollettino: ListItem[] }>(),
  },
});
