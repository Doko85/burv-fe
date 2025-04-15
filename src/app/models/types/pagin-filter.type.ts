export type PagingFilter = {
  /**
   *  Rappresenta la la pagina che l'utente vuole visionare.
   *  Può essere null (se è null la lista non sarà paginata)
   */
  pageIndex?: number;
  /**
   *  Rappresenta il numero di elementi per pagina selezionato dall'utente
   *  Può essere null (se è null la lista non sarà paginata)
   */
  pageSize?: number;
  orderColumn?: string | undefined;
  typeOrder?: string | undefined;
};
