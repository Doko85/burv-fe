
export type IOperationResult<T> = {
    /**
     *  Codice dell'operazione
     */
    code: string;
    /**
     *  Stringa descrittiva dell'esito dell'operazione
     */
    value: string;
    /**
     *  Object contenente dati di ogni genere a seconda dell'esigenza.
     *  Utilizzato quando l'operazione deve restituire un risultato.
     */
    data: T;
    /**
     *  Verifica l'esito di Code, se è "OK" restituisce true
     */
    isSuccess: boolean;
}