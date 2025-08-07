export type GetCopertinaRequest = {
  idTipoBollettino?: number;
  idSottoTipoBollettino?: number;
};

export type GetCopertinaResponse = {
  id: number;
  nomeCopertina: string;
  hasImage: boolean;
};

export type IGalleryItem = {
  idGallery: number;
  descrLuogo: string;
  descrDidascalia: string;
  descrArchivio: string;
  fileName: string;
  imgByte?: string; // opzionale, base64
  pathFileRemoto?: string; // opzionale, URL remoto
  dataModifica: Date | string;
  email: string;
  fgPubblicato: boolean;
  descrSoggetto: string;
  numBurv: string;
};

export type GetGalleryResponse = {
  idGallery: number;
  descrLuogo: string;
  descrDidascalia: string;
  descrArchivio: string;
  fileName: string;
  imgByte?: string;
  pathFileRemoto?: string;
  dataModifica: Date | string;
  email: string;
  fgPubblicato: boolean;
  descrSoggetto: string;
  numBurv: string;
};

export type GetGalleryRequest = {
  orderColumn: string;
  typeOrder: string;
  pageIndex: number;
  pageSize: number;
  fgAssociatedBurv: boolean;
  numBurv: string;
  fgPubblicato: boolean;
};
