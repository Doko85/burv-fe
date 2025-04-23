import { ATTO_INTEGRALE } from '@data/atto-integrale';
import { CODICE_FATTURAZIONE } from '@data/codice-fatturazione';
import { MATERIA } from '@data/materia';
import { SOTTOSCRIVENTE } from '@data/sottoscrivente';
import { TIPI_ATTO } from '@data/tipi-atto';
import { TIPO_CONCORSO } from '@data/tipo-concorso';
import { TIPO_PAGAMENTO } from '@data/tipo-pagamento';
import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestioneAttoHttpService {
  getTypes(): Observable<ListItem[]> {
    return of(TIPI_ATTO.sort((a, b) => +(a?.code ?? 0) - +(b?.code ?? 0)));
  }

  getMateria(): Observable<ListItem[]> {
    return of(MATERIA);
  }

  getAttoIntegrale(): Observable<ListItem[]> {
    return of(ATTO_INTEGRALE);
  }

  getSottoscrivente(): Observable<ListItem[]> {
    return of(SOTTOSCRIVENTE);
  }

  getTipoConcorso(): Observable<ListItem[]> {
    return of(TIPO_CONCORSO);
  }

  getCodiceFatturazione(tipoConcorso: number): Observable<ListItem[]> {
    if (tipoConcorso === 1) return of(CODICE_FATTURAZIONE);
    return of(CODICE_FATTURAZIONE.filter((x) => x.value != 1));
  }

  getTipoPagamento(): Observable<ListItem[]> {
    return of(TIPO_PAGAMENTO);
  }
}
