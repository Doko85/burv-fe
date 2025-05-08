import { PagingFilter } from '@models/types/pagin-filter.type';

export type BollettinoDaFirmareRequest = {
  numero?: string;
  descrizione?: string;
  tipologia_id?: number;
  data_pubblicazione?: Date;
} & PagingFilter;
