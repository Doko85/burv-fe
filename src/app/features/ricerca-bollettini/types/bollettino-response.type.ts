import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';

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
