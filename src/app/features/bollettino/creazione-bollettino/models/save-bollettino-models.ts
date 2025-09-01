export type SaveBollettinoRequest = {
  idBurv: number;
  publishDate: Date;
  numburv: string;
  idStato: number;
  fgstoricizzato: boolean;
  descrbollettino: string;
  idType: number;
  idSubType: number;
  idCopertina: number;
  fgMultivolume: boolean;
  numVolume: number;
  codEnte: string;
  lst_AttiAssociati: AttiAssociati[];
};

export type AttiAssociati = {
  idAtto: number;
  order: number;
};

export type SaveBollettinoResponse = {
  ret_value: number;
  ret_message: string;
};
