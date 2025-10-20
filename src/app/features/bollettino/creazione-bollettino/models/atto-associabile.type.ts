import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';

export type AttoAssociabile = {
  codInternoAtto?: number;
  dataInsertAtto?: Date;
  dataAtto?: Date;
  dataInvioAtto?: Date;
  numAtto?: number;
  tipoAttoId: number;
  tipoAttoDescr: string;
  sottoTipoAttoId?: number;
  oggetto?: string;
  bollettinoPersonale?: boolean;
  strutturaCode?: string;
  strutturaName?: string;
  enteInserzionistaCode?: string;
  enteInserzionistaType?: number;
  enteInserzionistaName?: string;
  materiaId?: number;
  materiaDescr?: string;
  burvStatoId?: number;
  burvDataPubblicazione?: Date;
  attoIntegrale?: boolean;
  numOrdinamentoInBurv?: number;
  source?: string;
  numPrecedenzaTipologia: number;
  prefissoStruttura?: string;
  defaultSelectedForBollettinoPersonale?: boolean;
  bollettinoAttiAssociablesSearchType?: AttiAssociabiliSearch;
};

export type RemoveAttoAssociabileRequest = {
  idBurv: number;
  idTipoBollettino: number;
  idSottoTipoBollettino?: number;
  idsAtto: number[];
};

export type AttoAssociato = {
  idAtto: number;
  order: number;
};
