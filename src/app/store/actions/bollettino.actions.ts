import {
  GetBollettiniAssociabiliRequest,
  GetBollettiniAssociabiliResponse,
} from '@features/dashboard/components/creazione-bollettino/Models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from '@features/dashboard/components/creazione-bollettino/Models/get-bollettino-new-numero-models';
import {
  GetCopertinaRequest,
  GetCopertinaResponse,
  GetGalleryRequest,
  GetGalleryResponse,
} from '@features/dashboard/components/creazione-bollettino/Models/get-copertina-models';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/dashboard/components/creazione-bollettino/Models/save-bollettino-models';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const BollettinoActions = createActionGroup({
  source: 'Bollettino',
  events: {
    GetBollettiniDaFirmare: props<BollettinoDaFirmareRequest>(),
    GetBollettiniDaFirmareSuccess: props<{ bollettiniDaFirmare: GridData<BollettinoDaFirmare> }>(),
    GetTipologiaBollettino: emptyProps(),
    GetTipologiaBollettinoSuccess: props<{ tipologiaBollettino: ListItem[] }>(),
    GetTipologiaBollettinoCreate: emptyProps(),
    GetTipologiaBollettinoCreateSuccess: props<{ tipologiaBollettinoCreate: TipologiaBollettino[] }>(),
    GetSottoTipoBollettino: props<{ idTipoBollettino: number }>(),
    GetSottoTipoBollettinoSuccess: props<{ sottoTipoBollettino: SottoTipologiaBollettino[] }>(),
    GetCopertinaBollettino: props<{ getCopertinaRequest: GetCopertinaRequest }>(),
    GetCopertinaBollettinoSuccess: props<{ copertinaBollettino: GetCopertinaResponse[] }>(),
    GetBollettiniAssociabili: props<{ getBollettiniAssociabiliRequest: GetBollettiniAssociabiliRequest }>(),
    GetBollettiniAssociabiliSuccess: props<{ bollettiniAssociabili: GetBollettiniAssociabiliResponse[] }>(),
    GetBollettinoNewNumero: props<{ getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest }>(),
    GetBollettinoNewNumeroSuccess: props<{ newNumeroBollettino: string }>(),
    SaveBollettino: props<{ saveBollettinoRequest: SaveBollettinoRequest }>(),
    SaveBollettinoSuccess: props<{ saveBollettinoResponse: SaveBollettinoResponse }>(),
    GetGallery: props<{ getGalleryRequest: GetGalleryRequest }>(),
    GetGallerySuccess: props<{ getGalleryResponse: GridData<GetGalleryResponse> }>(),
  },
});
