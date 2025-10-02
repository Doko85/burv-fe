export type GetNewNumeroBollettinoRequest = {
  publishDate: string;
  idTipoBollettino: number;
  numberBollettinoParent: number;
  idBollettino?: number;
};

export type GetNewNumeroBollettinoResponse = {
  data: string;
};
