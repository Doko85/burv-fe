export type BollettinoResponse = {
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
  origine: string;
  // esitoInvioConservazione?: 'ok' | 'ko' | 'pending' | null | undefined;
  azioniStatoIcon: ActionByState[];
  azioniStatoDdl: ActionByState[];
};

export type ActionByState = {
  statoDescr: string;
  azioneDescr: string;
  helpLabelAzione?: string;
  ordine: number;
};
