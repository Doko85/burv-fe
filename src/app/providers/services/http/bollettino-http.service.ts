import { BOLLETTINI_DA_FIRMARE } from '@data/bollettini-da-firmare';
import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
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
import { getPreviewRequest } from '@features/bollettino/creazione-bollettino/models/get-preview-request';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { AttiAssociabiliRequest, BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';
import { BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';

import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BollettinoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  getBollettiniDaFirmare(request: BollettinoDaFirmareRequest): Observable<GridData<BollettinoDaFirmare>> {
    console.log(request);
    return of(BOLLETTINI_DA_FIRMARE);
  }

  getTipologiaBollettino(idtypebollettino: number | null): Observable<TipologiaBollettino[]> {
    const formData = new FormData();
    if (idtypebollettino) {
      formData.append('idtypebollettino', idtypebollettino.toString());
    }
    return this.#http.post<TipologiaBollettino[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetTipologiaBollettinoDDL`,
      formData,
    );
  }

  getSottoTipoBollettino(idTypeBollettino: number): Observable<SottoTipologiaBollettino[]> {
    const formData = new FormData();
    formData.append('idTypeBollettino', idTypeBollettino.toString());
    return this.#http.post<SottoTipologiaBollettino[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetSottoTipologiaBollettinoDDL`,
      formData,
    );
  }

  getCopertinaBollettino(req: GetCopertinaRequest): Observable<GetCopertinaResponse[]> {
    return this.#http.post<GetCopertinaResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetCopertinaDDL`, req);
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
    return this.#http.post<SaveBollettinoResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/SaveBollettinoAsync`, req);
  }

  getGallery(req: GetGalleryRequest): Observable<GridData<GetGalleryResponse>> {
    return this.#http.post<GridData<GetGalleryResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetCopertineGallery`, req);
  }

  getAttiAssociabili(request: AttiAssociabiliRequest): Observable<GridData<AttoAssociabile>> {
    return this.#http.post<GridData<AttoAssociabile>>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetAttiAssociablesAsync`,
      request,
    );
  }

  getTipoAttoAssociabili(request: BaseAttiAssociabiliRequest): Observable<ListItem[]> {
    return this.#http.post<ListItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetTipologiaAttoInBurvDDL`, { request });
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

  previewPdf(bollettino: BollettinoResponse): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/PdfPreviewbyId`,
      { id: bollettino.id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewHtml(bollettino: BollettinoResponse): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/htmlPreviewbyId`,
      { id: bollettino.id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewPdfById(bollettino: getPreviewRequest): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/PdfPreviewbyId`,
      { id: bollettino.id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewHtmlById(bollettino: getPreviewRequest): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/htmlPreviewbyId`,
      { id: bollettino.id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  previewDocx(bollettino: BollettinoResponse): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/DocxPreviewbyId`,
      { id: bollettino.id },
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }

  reportExcel(bollettino: BollettinoResponse): Observable<HttpResponse<Blob>> {
    return this.#http.post(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/ExcelById`,
      { id: bollettino.id },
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
}
