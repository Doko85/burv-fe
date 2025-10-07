export type SaveBollettinoRequest = {
  idBurv?: number;
  publishDate: Date;
  numburv: string;
  idStato: number;
  fgstoricizzato: boolean;
  descrbollettino: string;
  idType: number;
  idSubType?: number;
  idCopertina: number | null;
  fgMultivolume?: boolean | null;
  numVolume?: number;
  codEnte: string;
  lst_AttiAssociati: AttiAssociati[];
  idTypeCopertina: number;
  numberBurvParent?: string;
  idImgCopertinaGallery?: number;
  trimestre?: string;
};

export type AttiAssociati = {
  idAtto: number;
  order: number;
};

export type SaveBollettinoResponse = {
  ret_value: number;
  ret_message: string;
};
