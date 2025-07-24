export type GetCopertinaRequest = {
  idTipoBollettino?: number;
  idSottoTipoBollettino?: number;
};

export type GetCopertinaResponse = {
  id: number;
  nomeCopertina: string;
  hasImage: boolean;
};
