import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { ResponseEntity } from '@models/types/response-entity.type';

export type BaseBollettinoResponse = {
  id: number;
  numero: string;
  dataPubblicazione: Date;
  statoId: number;
  statoDescr: string;
  descrizioneBollettino: string;
  tipoBollettinoId: number;
  tipoBollettinoDescr: string;
  sottoTipoBollettinoId: number;
  sottoTipoBollettinoDescr: string;
  tipoCopertinaId: number;
  tipoCopertinaDescr: string;
  isMultivolume: boolean;
  numeroVolume: number;
  galleryImgId: number;
};

export type BollettinoResponse = BaseBollettinoResponse & {
  origine: string;
  // esitoInvioConservazione?: 'ok' | 'ko' | 'pending' | null | undefined;
  azioniStatoIcon: ActionByState[];
  azioniStatoDdl: ActionByState[];
  descrizioneStatoPrecedente?: string;
};

export type BollettinoDetailResponse = BaseBollettinoResponse & {
  lst_atti: AttoAssociabile[];
  anno: number;
  trimestre: number;
  numeroBurvParent?: string;
  idBurvParent?: number;
};

export type ActionByState = {
  statoDescr: string;
  azioneDescr: string;
  helpLabelAzione?: string;
  ordine: number;
};

export type BollettinoHistoryResponse = {
  idBurv?: number;
  idBurvPersonale?: number;
  stato?: ResponseEntity;
  statoPrecedente?: ResponseEntity;
  operazione?: ResponseEntity;
  utente?: string;
  dataInserimento?: Date;
};
