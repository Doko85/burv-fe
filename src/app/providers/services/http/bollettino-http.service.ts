import { BOLLETTINI_DA_FIRMARE } from '@data/bollettini-da-firmare';
import { AttoAssociabile, AttoAssociato, RemoveAttoAssociabileRequest } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import {
  GetBollettiniAssociabiliRequest,
  GetBollettiniAssociabiliResponse,
} from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from '@features/bollettino/creazione-bollettino/models/get-bollettino-new-numero-models';
import {
  GetCopertinaRequest,
  GetCopertinaResponse,
  GetGalleryRequest,
  GetGalleryResponse,
} from '@features/bollettino/creazione-bollettino/models/get-copertina-models';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { AttiAssociabiliRequest, BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoAction } from '@features/ricerca-bollettini/types/bollettino-actions.enum';
import { BollettinoActionsRequest, BollettinoHistoryRequest, BollettinoRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';
import { BollettinoDetailResponse, BollettinoHistoryResponse, BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';

import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BollettinoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  getBollettinoDetails(id: number, bollettino: BollettinoResponse | undefined): Observable<BollettinoDetailResponse> {
    let params = new HttpParams();

    if (bollettino) {
      params = params.set('idType', bollettino.tipoBollettinoId.toString());
      if (bollettino.sottoTipoBollettinoId) {
        params = params.append('idSubType', bollettino.sottoTipoBollettinoId.toString());
      }
    }
    return this.#http.get<BollettinoDetailResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}`, { params });
  }

  getBollettiniDaFirmare(request: BollettinoDaFirmareRequest): Observable<GridData<BollettinoDaFirmare>> {
    console.log(request);
    return of(BOLLETTINI_DA_FIRMARE);
  }

  getTipologiaBollettino(idType: number | null): Observable<TipologiaBollettino[]> {
    let params = new HttpParams();
    if (idType) {
      params = params.append('idType', idType.toString());
    }

    return this.#http.get<TipologiaBollettino[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/annex/types`, { params });
  }

  getSottoTipoBollettino(idType: number, idSubType?: number): Observable<SottoTipologiaBollettino[]> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.append('idSubType', idSubType.toString());
    }

    return this.#http.get<SottoTipologiaBollettino[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/annex/subTypes`, { params });
  }

  getCopertinaBollettino(req: GetCopertinaRequest): Observable<GetCopertinaResponse[]> {
    let params = new HttpParams();
    if (req.idTipoBollettino) {
      params = params.append('idType', req.idTipoBollettino.toString());
    }
    if (req.idSottoTipoBollettino) {
      params = params.append('idSubType', req.idSottoTipoBollettino.toString());
    }

    return this.#http.get<GetCopertinaResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/annex/coverTypes`, { params });
  }

  getBollettiniAssociabili(req: GetBollettiniAssociabiliRequest): Observable<GetBollettiniAssociabiliResponse[]> {
    return this.#http.post<GetBollettiniAssociabiliResponse[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetBollettiniAssociablesToSupplementoDDL`,
      req,
    );
  }

  getBollettinoNewNumero(req: GetNewNumeroBollettinoRequest): Observable<string> {
    return this.#http.post<string>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetNewNumberBollettino`, req);
  }

  saveBollettino(req: SaveBollettinoRequest): Observable<SaveBollettinoResponse> {
    return this.#http.post<SaveBollettinoResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini`, req);
  }

  getGallery(req: GetGalleryRequest): Observable<GridData<GetGalleryResponse>> {
    return this.#http.post<GridData<GetGalleryResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetCopertineGallery`, req);
  }

  getCoverById(id: number, coverId: number): Observable<GetGalleryResponse> {
    return this.#http.get<GetGalleryResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}/covers/${coverId}`);
  }

  getAttiAssociabili(request: AttiAssociabiliRequest): Observable<GridData<AttoAssociabile>> {
    return this.#http.post<GridData<AttoAssociabile>>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetAttiAssociablesAsync`,
      request,
    );
  }

  getTipoAttoAssociabili(request: BaseAttiAssociabiliRequest): Observable<ListItem[]> {
    let params = new HttpParams().append('searchType', request.attoAssociableSearchType);
    if (request.tipoBollettinoid) {
      params = params.append('typeId', request.tipoBollettinoid);
    }
    if (request.sottoTipoBollettinoid) {
      params = params.append('subTypeId', request.sottoTipoBollettinoid);
    }

    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetTipologiaAttoInBurvDDL`, { params });
  }

  getTrimestri(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetTrimestriDDL`);
  }

  getStatiBollettino(): Observable<ListItem[]> {
    return this.#http.get<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetStatiBollettinoDDL`);
  }

  getRicercaBollettini(request: BollettinoRequest): Observable<GridData<BollettinoResponse>> {
    return this.#http.post<GridData<BollettinoResponse>>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetBollettiniSearchAsync`,
      request,
    );
  }

  deleteBollettino(id: number, idType: number, idSubType: number): Observable<unknown> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.set('idSubType', idSubType?.toString());
    }
    return this.#http.delete(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}`, { params });
  }

  previewPdfById(id: number): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/PdfPreviewbyId`,
      { id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewHtmlById(id: number): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/htmlPreviewbyId`,
      { id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewDocx(id: number): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/DocxPreviewbyId`,
      { id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  reportExcel(id: number): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/ExcelById`,
      { id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  firmaBollettino(id: number, alias: string, pin: string): Observable<boolean> {
    console.log(alias, pin);
    return this.#http.post<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}/FirmaBollettino`, { alias, pin });
  }

  disassociaAtto(request: RemoveAttoAssociabileRequest): Observable<unknown> {
    return this.#http.post<unknown>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/RemoveAttoFromBollettino`, request);
  }

  updateStatus(id: number, request: BollettinoActionsRequest, action: BollettinoAction): Observable<boolean> {
    return this.#http.put<boolean>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}/actions/${action}`, request);
  }

  history(id: number, request: BollettinoHistoryRequest): Observable<BollettinoHistoryResponse[]> {
    return this.#http.post<BollettinoHistoryResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${id}/history`, request);
  }

  pastQuarterByDate(date: Date): Observable<string> {
    const params = new HttpParams().set('date', date.toISOString());
    return this.#http.get<string>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetPastQuarterByDate`, { params });
  }

  associaAtti(idBurv: number, idType: number, idSubType: number, idsAtto: number[]): Observable<unknown> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.set('idSubType', idSubType?.toString());
    }
    return this.#http.post<unknown>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${idBurv}/atti`, idsAtto, { params });
  }

  getAttiAssociati(idBurv: number, idType: number, idSubType: number): Observable<AttoAssociabile[]> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.set('idSubType', idSubType?.toString());
    }
    return this.#http.get<AttoAssociabile[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${idBurv}/atti`, { params });
  }

  reorderAtti(idBurv: number, idType: number, idSubType: number, atti: AttoAssociato[]): Observable<unknown> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.set('idSubType', idSubType?.toString());
    }
    return this.#http.post<unknown>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${idBurv}/atti/reorder`, atti, { params });
  }

  defaultOrder(idBurv: number, idType: number, idSubType: number): Observable<unknown> {
    let params = new HttpParams().set('idType', idType.toString());
    if (idSubType) {
      params = params.set('idSubType', idSubType?.toString());
    }
    return this.#http.put<unknown>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/${idBurv}/atti/default`, {}, { params });
  }
}
