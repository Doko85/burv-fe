export type CodiceFatturazioneFilter = {
  /*
   *  id ente è idorganizazzione dell'utente loggato o ente autore (passato da FE)
   */
  idEnte?: number;
  idTipologiaAtto: number;
  idSottoTipologiaAtto?: number;
};
