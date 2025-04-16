import { PagingFilter } from '@models/types/pagin-filter.type';

import { AttoSearchType } from './atto-search-type.enum';

export type CercaAttoRequest = PagingFilter & {
  attoSearchType: AttoSearchType;
  numAtto?: number;
  dataAtto?: Date;
  idAtto?: number;
  idStruttura?: number;
  // MIEI
  attoType?: number;
  oggetto?: string;
  idStato?: number;
  dataInvioAtto?: Date;
};
