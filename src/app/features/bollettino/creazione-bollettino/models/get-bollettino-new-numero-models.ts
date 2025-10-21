export type GetNewNumeroBollettinoRequest = {
  publishDate?: string | null;
  idTipoBollettino: number;
  numberBollettinoParent: number | null;
  idBollettino?: number;
};

export type GetNewNumeroBollettinoResponse = {
  data: string;
};
