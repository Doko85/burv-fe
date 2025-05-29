import { PagingFilter } from '@models/types/pagin-filter.type';

export type ConsultaStoricoRequest = PagingFilter & {
  idAtto: number;
  numAtto?: number | undefined;
  operazione?: string | undefined;
  dataOperazine?: Date | undefined;
};
