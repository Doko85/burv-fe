import { ATTO_INTEGRALE } from '@data/atto-integrale';
import { CODICE_FATTURAZIONE } from '@data/codice-fatturazione';
import { MATERIA } from '@data/materia';
// import { SOTTOSCRIVENTE } from '@data/sottoscrivente';
// import { TIPI_ATTO } from '@data/tipi-atto';
import { TIPO_CONCORSO } from '@data/tipo-concorso';
import { TIPO_PAGAMENTO } from '@data/tipo-pagamento';
import { ListItem } from '@models/types/list-item.type';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestioneAttoHttpService {
  readonly #http: HttpClient = inject(HttpClient);
  getTypes(): Observable<ListItem[]> {
    // return of(TIPI_ATTO.sort((a, b) => +(a?.code ?? 0) - +(b?.code ?? 0)));
    return this.#http.post<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTipologiaAttoDDL`, null);
  }

  getMateria(): Observable<ListItem[]> {
    return of(MATERIA);
  }

  getAttoIntegrale(): Observable<ListItem[]> {
    return of(ATTO_INTEGRALE);
  }

  getSottoscrivente(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetSottoscriventeDDL`);
    // return of(SOTTOSCRIVENTE);
  }

  getTipoConcorso(): Observable<ListItem[]> {
    return of(TIPO_CONCORSO);
  }

  getCodiceFatturazione(): Observable<ListItem[]> {
    return of(CODICE_FATTURAZIONE);
  }

  getTipoPagamento(): Observable<ListItem[]> {
    return of(TIPO_PAGAMENTO);
  }

  getFormulaIniziale(idtipoAtto: number): Observable<string> {
    return this.#http.post<string>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetDefaultFieldByTipoAtto`, {
      codeFiled: 'FORMULA_INIZIALE',
      idtipoAtto,
    });
  }

  getFormulaFinale(idtipoAtto: number): Observable<string> {
    return this.#http.post<string>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetDefaultFieldByTipoAtto`, {
      codeFiled: 'FORMULA_FINALE',
      idtipoAtto,
    });
  }
}
