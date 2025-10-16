export type BollettinoRequest = {
  lst_idsState?: number[];
  lst_idsTipology?: number[];
  lst_idsSubTipology?: number[];
  datePublish?: Date;
  numBurv?: string;
  descrizione?: string;
};

export type BollettinoActionsRequest = {
  typeId: number;
  subTypeId?: number;
};

export type BollettinoHistoryRequest = {
  utente?: string;
  operazione?: string;
  dataOperazione?: Date;
};
