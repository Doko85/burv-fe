import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { GetBollettiniAssociabiliResponse } from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import { GetCopertinaResponse, GetGalleryResponse } from '@features/bollettino/creazione-bollettino/models/get-copertina-models';
import { SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { BollettinoDetailResponse, BollettinoHistoryResponse, BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';

export type BollettinoState = {
  bollettiniDaFirmare?: GridData<BollettinoDaFirmare> | undefined;
  tipologiaBollettino?: TipologiaBollettino[] | undefined;
  sottoTipoBollettino?: SottoTipologiaBollettino[] | undefined;
  copertinaBollettino?: GetCopertinaResponse[] | undefined;
  saveBollettinoResponse?: SaveBollettinoResponse | undefined;
  newNumeroBollettino?: string | undefined;
  bollettiniAssociabili?: GetBollettiniAssociabiliResponse[] | undefined;
  getGalleryResponse?: GridData<GetGalleryResponse> | undefined;
  attiAssociabili?: GridData<AttoAssociabile> | undefined;
  tipologiaAtti?: ListItem[] | undefined;
  trimestri?: ListItem[] | undefined;
  ricercaBollettini?: GridData<BollettinoResponse> | undefined;
  statiBollettino?: ListItem[] | undefined;
  bollettino?: BollettinoDetailResponse | undefined;
  actionExecuted: boolean;
  history?: BollettinoHistoryResponse[] | undefined;
};
