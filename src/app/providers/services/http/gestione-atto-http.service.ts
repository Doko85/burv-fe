import { FileItem } from '@components/form/attachments/models/file';
import { ATTO_INTEGRALE } from '@data/atto-integrale';
import { ActCheckNumberDate } from '@features/gestione-atto/models/act-check-num-date';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { AzioneFormureRequest } from '@features/gestione-atto/models/azione-formule-request-type';
import { CodiceFatturazioneFilter } from '@features/gestione-atto/models/codice-fatturazione-filter.type';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { Ente } from '@features/gestione-atto/models/ente.type';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { ActionResult } from '@models/types/action-result.type';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { TariffarioAtto } from '@models/types/tariffario-atto.type';

import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestioneAttoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  getStates(attoSearchType: AttoSearchType): Observable<ListItem[]> {
    const params = new HttpParams().append('attoSearchType', attoSearchType);
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetStatiAttoDDL`, { params });
  }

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
  }

  getCodiceFatturazione(filter: CodiceFatturazioneFilter): Observable<CodiceFatturazione[]> {
    return this.#http.post<CodiceFatturazione[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetCodiceFatturazioneDDL`, filter);
  }

  getTipoPagamento(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetModalitaPagamentoDDL`);
  }

  getFormule(request: AzioneFormureRequest): Observable<DefaultField[]> {
    return this.#http.post<DefaultField[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetDefaultFieldByTipoAtto`, request);
  }

  getAttoDetail(idAtto: number): Observable<AttoDetail> {
    return this.#http.post<AttoDetail>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttoFullDetailAsync`, idAtto);
  }

  getStrutture(idTipoAtto_DefaultStructure?: number, filter?: string): Observable<ListItem[]> {
    return this.#http.post<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetStruttureDDLAsync`, {
      idTipoAtto_DefaultStructure,
      filter,
    });
  }

  getPrefissoStrutture(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetPrefissoStrutturaDDL`);
  }

  getSottotipo(idtipoAtto: number): Observable<ListItem[]> {
    return this.#http.post<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetSottoTipologiaAttoDDL`, idtipoAtto);
  }

  getEnteUtente(): Observable<Ente> {
    return this.#http.get<Ente>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetEnteUser`);
  }

  getTipologieEnti(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTipoEntiDDL`);
  }

  getEntiAutore(id_tipo_ente: number): Observable<ListItem[]> {
    const params = new HttpParams().append('id_tipo_ente', id_tipo_ente);
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetEntiByType`, { params });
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

  checkActNumber(atto_request: AttoRequest): Observable<boolean> {
    const form_data = new FormData();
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
    return this.#http.post<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/CheckActNumber`, form_data);
  }

  checkActDate(atto_request: ActCheckNumberDate): Observable<boolean> {
    return this.#http.post<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/CheckActValidityDate`, atto_request);
  }

  getAllEntiInserzionista(query = '', filterOnlyCode?: boolean, type_ente?: number): Observable<Record<string, ListItem[]>> {
    const params = new HttpParams()
      .append('query', query)
      .append('type_ente', type_ente ?? '')
      .append('filterOnlyCode', filterOnlyCode ?? false);
    return this.#http.get<Record<string, ListItem[]>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAllEntiAsync`, { params });
  }

  getEnti(query = ''): Observable<ListItem[]> {
    const params = new HttpParams().append('query', query);
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Common/GetListEnti`, { params });
  }

  getTariffarioAtto(atto_request: AttoRequest, attachments: FileItem[]): Observable<TariffarioAtto> {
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
    return this.#http.post<TariffarioAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/CalcoloTariffe`, form_data);
  }

  getRifiutaAtto(id_atto: number): Observable<RifiutaAtto> {
    return this.#http.get<RifiutaAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id_atto}/RifiutaAttoTemplate`);
  }

  getActOperations(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetOperazioniStoricoDDL`);
  }
}
