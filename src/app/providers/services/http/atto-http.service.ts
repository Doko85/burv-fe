import { FileItem } from '@components/form/attachments/models/file';
import { AllegatiAtto } from '@features/gestione-atto/models/allegati-atto.type';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { ActHistoryRequest } from '@features/ricerca-atti/components/consulta-storico/models/act-history-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { ActionResult } from '@models/types/action-result.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { RifiutaAttoSimple } from '@models/types/rifiuta-atto-simple';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';

import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AttoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  viewHistory(request: ActHistoryRequest): Observable<StoricoAtto[]> {
    return this.#http.post<StoricoAtto[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${request.idAtto}/history`, request);
  }

  getTariffario(): Observable<TariffarioGenericoAtto> {
    return this.#http.get<TariffarioGenericoAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTariffario`);
  }

  getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>> {
    return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttiAsync`, cercaAttoRequest);
  }

  getAttoDetail(id: number): Observable<AttoDetail> {
    return this.#http.post<AttoDetail>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttoFullDetailAsync`, id);
  }

  validateActsAsync(ids: number[], numBollettino: number): Observable<AttoResponse[]> {
    return this.#http.put<AttoResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/validate`, { ids, numBollettino });
  }

  rejectActsAsync(request: RifiutaAttoSimple): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/rejectMany`, request);
  }

  rejectActAsync(act: RifiutaAtto): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/rejectWithMail`, act);
  }

  deleteActsAsync(ids: number[]): Observable<AttoResponse[]> {
    return this.#http.put<AttoResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/delete`, { ids });
  }

  toggleAttachableStatusActsAsync(ids: number[]): Observable<AttoResponse[]> {
    return this.#http.put<AttoResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/toggleAttachableStatus`, { ids });
  }

  validateActAsync(atto: AttoResponse, numBollettino: number): Observable<AttoResponse> {
    return this.#http.put<AttoResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${atto.idAtto}/validate`, {
      atto,
      numBollettino,
    });
  }

  deleteActAsync(id: number): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/delete`, {});
  }

  downloadPromulga(atto_request: AttoRequest, attachments: FileItem[]): Observable<HttpResponse<Blob>> {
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
    return this.#http.post(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/promulga`, form_data, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  downloadAnnesso(id_act: number, id_attachment: number): Observable<HttpResponse<Blob>> {
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id_act}/DownloadAttachmentAtto/${id_attachment}`, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  downloadHTMLPreview(atto_request: AttoRequest, attachments: FileItem[]): Observable<HttpResponse<Blob>> {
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
    return this.#http.post(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/htmlPreview`, form_data, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  downloadHTMLPreviewById(id: number, attachments = false): Observable<HttpResponse<Blob>> {
    const params: HttpParams = new HttpParams().set('attachments', attachments);
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/htmlPreview`, {
      params,
      observe: 'response',
      responseType: 'blob',
    });
  }

  downloadPDFPreview(atto_request: AttoRequest, attachments: FileItem[]): Observable<HttpResponse<Blob>> {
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
    return this.#http.post(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/pdfPreview`, form_data, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  downloadPDFPreviewById(id: number, attachments = false): Observable<HttpResponse<Blob>> {
    const params: HttpParams = new HttpParams().set('attachments', attachments);
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/pdfPreview`, {
      params,
      observe: 'response',
      responseType: 'blob',
    });
  }

  exportActHistoryExcel(request: ActHistoryRequest): Observable<HttpResponse<Blob>> {
    return this.#http.post(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${request.idAtto}/history/export`, request, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  sendAct(atto_request: AttoRequest, attachments: FileItem[]): Observable<ActionResult> {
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
    return this.#http.post<ActionResult>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/send`, form_data);
  }

  sendActById(id: number): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/send`, {});
  }

  getActAttachments(id: number): Observable<AllegatiAtto[]> {
    return this.#http.get<AllegatiAtto[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/attachments`);
  }

  getEntiAutocomplete(query = '', filterOnlyCode?: boolean, type_ente?: number): Observable<Record<string, ListItem[]>> {
    const params = new HttpParams()
      .append('query', query)
      .append('type_ente', type_ente ?? '')
      .append('filterOnlyCode', filterOnlyCode ?? false);
    return this.#http.get<Record<string, ListItem[]>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAllEntiAsync`, { params });
  }

  getStrutture(idTipoAtto_DefaultStructure?: number, filter?: string): Observable<ListItem[]> {
    return this.#http.post<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetStruttureDDLAsync`, {
      idTipoAtto_DefaultStructure,
      filter,
    });
  }
}
