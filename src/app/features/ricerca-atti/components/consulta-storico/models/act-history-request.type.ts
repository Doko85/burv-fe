import { PagingFilter } from '@models/types/pagin-filter.type';

export type ActHistoryRequest = PagingFilter & {
  idAtto: number;
  operation?: number | undefined;
  operationDate?: Date | undefined;
};
