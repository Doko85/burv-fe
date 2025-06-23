import { ActHistoryRequest } from '@features/ricerca-atti/components/consulta-storico/models/act-history-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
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

  viewHistory(request: ActHistoryRequest): Observable<GridData<StoricoAtto>> {
    return this.#http.post<GridData<StoricoAtto>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${request.idAtto}/history`, request);
  }

  getTariffario(): Observable<TariffarioGenericoAtto> {
    return this.#http.get<TariffarioGenericoAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTariffario`);
  }

  getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>> {
    return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttiAsync`, cercaAttoRequest);
  }

  validateActsAsync(ids: number[], numBollettino: number): Observable<AttoResponse[]> {
    return this.#http.put<AttoResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/validate`, { ids, numBollettino });
  }

  rejectActsAsync(ids: number[]): Observable<AttoResponse[]> {
    return this.#http.put<AttoResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/reject`, { ids });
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

  rejectActAsync(act: RifiutaAtto): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/reject`, act);
  }

  deleteActAsync(id: number): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${id}/delete`, {});
  }

  downloadPromulga(atto: AttoResponse): Observable<HttpResponse<Blob>> {
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${atto.idAtto}/promulga`, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  // Per questo metodo non è presente il parametro idAtto perché l'azione può essere eseguita anche se l'atto non è ancora stato salvato
  downloadHTMLPreview(atto: AttoResponse, attachments = false): Observable<HttpResponse<Blob>> {
    const params: HttpParams = new HttpParams().set('attachments', attachments);
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${atto.idAtto}/htmlPreview`, {
      params,
      observe: 'response',
      responseType: 'blob',
    });
  }

  // Per questo metodo non è presente il parametro idAtto perché l'azione può essere eseguita anche se l'atto non è ancora stato salvato
  downloadPDFPreview(atto: AttoResponse, attachments = false): Observable<HttpResponse<Blob>> {
    const params: HttpParams = new HttpParams().set('attachments', attachments);
    return this.#http.get(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/${atto.idAtto}/pdfPreview`, {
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
}
