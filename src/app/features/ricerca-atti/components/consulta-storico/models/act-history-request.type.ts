import { PagingFilter } from '@models/types/pagin-filter.type';

export type ActHistoryRequest = PagingFilter & {
  idAtto: number;
  numAtto?: number | undefined;
  operation?: string | undefined;
  operationDate?: Date | undefined;
};
