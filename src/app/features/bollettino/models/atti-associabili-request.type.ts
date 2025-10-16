import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';

import { AttiAssociabiliSearch } from './atti-associabili-search.enum';

export type BaseAttiAssociabiliRequest = {
  attoAssociableSearchType: AttiAssociabiliSearch;
  tipoBollettinoid?: number;
  sottoTipoBollettinoid?: number;
  lstIdsAttiToExclude?: number[];
};

export type AttiAssociabiliRequest = BaseAttiAssociabiliRequest & {
  trimestre?: string;
  ricecaFullText?: string;
  attoType?: AttoSearchType;
  numAtto?: number;
  dataAtto?: Date;
  dataInsertAtto?: Date;
  dataInvioAtto?: Date;
  idAtto?: number;
  strutturaCode?: number;
  enteInserzionistaCode?: number;
  enteInserzionistaType?: number;
  oggetto?: string;
  materiaId?: number;
  isAttoIntegrale?: boolean;
};
