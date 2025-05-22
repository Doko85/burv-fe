import { FileItem } from '@components/form/attachments/models/file';
import { ATTO_INTEGRALE } from '@data/atto-integrale';
import { CODICE_FATTURAZIONE } from '@data/codice-fatturazione';
// import { MATERIA } from '@data/materia';
// import { SOTTOSCRIVENTE } from '@data/sottoscrivente';
// import { TIPI_ATTO } from '@data/tipi-atto';
import { TIPO_CONCORSO } from '@data/tipo-concorso';
import { TIPO_PAGAMENTO } from '@data/tipo-pagamento';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { ActionResult } from '@models/types/action-result.type';
import { DefaultField } from '@models/types/default-field.type';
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
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetMateriaDDL`);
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

  getFormule(idtipoAtto: number): Observable<DefaultField[]> {
    return this.#http.post<DefaultField[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetDefaultFieldByTipoAtto`, {
      idtipoAtto,
    });
  }

  getAttoDetail(idAtto: number): Observable<AttoDetail> {
    return this.#http.post<AttoDetail>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttoFullDetailAsync`, idAtto);
  }

  saveAtto(atto_request: AttoRequest, attachments: FileItem[]): Observable<ActionResult> {
    const form_data = new FormData();

    attachments.forEach((item) => {
      if (item.file) form_data.append('files', item.file, item.file.name);
    });

    for (const [key, value] of Object.entries(atto_request)) {
      if (Array.isArray(value)) {
        value.forEach((item) => {
          form_data.append(key, JSON.stringify(item));
        });
      } else if (typeof value === 'object' && value !== null) {
        form_data.append(key, JSON.stringify(value));
      } else {
        form_data.append(key, value !== null && value !== undefined ? value.toString() : '');
      }
    }
    return this.#http.post<ActionResult>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/SaveActAsync`, form_data);
  }
}
