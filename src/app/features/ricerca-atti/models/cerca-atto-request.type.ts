import { PagingFilter } from '@models/types/pagin-filter.type';

import { AttoSearchType } from './atto-search-type.enum';

export type CercaAttoRequest = PagingFilter & {
  attoSearchType: AttoSearchType;
  attoType?: number;
  numAtto?: number;
  dataAttoDa?: Date;
  dataAttoA?: Date;
  dataInsertAttoDa?: Date;
  dataInsertAttoA?: Date;
  dataInvioAttoDa?: Date;
  dataInvioAttoA?: Date;
  idAtto?: number;
  strutturaCode?: number;
  enteInserzionistaCode?: number;
  // MIEI
  oggetto?: string;
  idStato?: number;
};
