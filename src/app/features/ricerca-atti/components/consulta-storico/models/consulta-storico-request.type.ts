import { PagingFilter } from '@models/types/pagin-filter.type';

export type ConsultaStoricoRequest = PagingFilter & {
  codiceInterno: number;
  numeroAtto?: number | undefined;
  operazione?: string | undefined;
  dataOperazine?: Date | undefined;
};
