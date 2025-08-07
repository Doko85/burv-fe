import { GetBollettiniAssociabiliResponse } from '@features/dashboard/components/creazione-bollettino/Models/get-bollettini-associabili-models';
import { GetCopertinaResponse, GetGalleryResponse } from '@features/dashboard/components/creazione-bollettino/Models/get-copertina-models';
import { SaveBollettinoResponse } from '@features/dashboard/components/creazione-bollettino/Models/save-bollettino-models';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';

export type BollettinoState = {
  bollettiniDaFirmare?: GridData<BollettinoDaFirmare> | undefined;
  tipologiaBollettino?: ListItem[] | undefined;
  tipologiaBollettinoCreate?: TipologiaBollettino[] | undefined;
  sottoTipoBollettino?: SottoTipologiaBollettino[] | undefined;
  copertinaBollettino?: GetCopertinaResponse[] | undefined;
  saveBollettinoResponse?: SaveBollettinoResponse | undefined;
  newNumeroBollettino?: string | undefined;
  bollettiniAssociabili?: GetBollettiniAssociabiliResponse[] | undefined;
  getGalleryResponse?: GridData<GetGalleryResponse> | undefined;
};
