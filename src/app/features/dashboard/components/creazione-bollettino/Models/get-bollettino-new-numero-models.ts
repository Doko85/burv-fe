export type GetNewNumeroBollettinoRequest = {
  publishDate: string;
  idTipoBollettino: number;
  numberBollettinoParent: number;
};

export type GetNewNumeroBollettinoResponse = {
  data: string;
};
