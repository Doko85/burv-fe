export type GetNewNumeroBollettinoRequest = {
  publishDate: string;
  idTipoBollettino: number;
  numberBollettinoParent: number | null;
  idBollettino?: number;
};

export type GetNewNumeroBollettinoResponse = {
  data: string;
};
