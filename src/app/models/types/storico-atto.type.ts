import { OperazioneAtto } from '@models/types/operazione-atto.type';

export type StoricoAtto = {
  idAtto: number;
  dataOperazione: Date;
  operazione: OperazioneAtto;
  statoPrecedende: string;
  statoSuccessivo: string;
  responsabile: string;
};
