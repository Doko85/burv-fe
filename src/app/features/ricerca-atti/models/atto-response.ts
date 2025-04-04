export type AttoResponse = {
  codiceInterno: number;
  struttura?: string;
  enteInserzionista?: string;
  tipologia?: string;
  oggetto: string;
  dataAtto: Date;
  dataInvioAtto?: Date;
  numeroAtto: string;
  stato: string;
  bollettinoDelPersonale?: boolean;
  tipologiaPubblicazione?: string;
};
