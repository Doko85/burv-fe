import { BOLLETTINI_DA_FIRMARE } from '@data/bollettini-da-firmare';
import { TIPOLOGIA_BOLLETTINO } from '@data/tipologia-bollettino';
import {
  GetBollettiniAssociabiliRequest,
  GetBollettiniAssociabiliResponse,
} from '@features/dashboard/components/creazione-bollettino/Models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from '@features/dashboard/components/creazione-bollettino/Models/get-bollettino-new-numero-models';
import {
  GetCopertinaRequest,
  GetCopertinaResponse,
  GetGalleryRequest,
  GetGalleryResponse,
} from '@features/dashboard/components/creazione-bollettino/Models/get-copertina-models';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/dashboard/components/creazione-bollettino/Models/save-bollettino-models';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';

import { HttpClient } from '@angular/common/http';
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

  getTipologiaBollettino(): Observable<ListItem[]> {
    return of(TIPOLOGIA_BOLLETTINO);
  }

  getTipologiaBollettinoCreate(): Observable<TipologiaBollettino[]> {
    //return of(TIPOLOGIA_BOLLETTINO);
    return this.#http.get<TipologiaBollettino[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetTipologiaBollettinoDDL`);
  }

  getSottoTipoBollettino(idTipoBollettin: number): Observable<SottoTipologiaBollettino[]> {
    return this.#http.post<SottoTipologiaBollettino[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetSottoTipologiaBollettinoDDL`,
      idTipoBollettin,
    );
    //return of(TIPOLOGIA_BOLLETTINO);
  }

  getCopertinaBollettino(req: GetCopertinaRequest): Observable<GetCopertinaResponse[]> {
    return this.#http.post<GetCopertinaResponse[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetCopertinaDDL`, req);
    //return of(TIPOLOGIA_BOLLETTINO);
  }

  getBollettiniAssociabili(req: GetBollettiniAssociabiliRequest): Observable<GetBollettiniAssociabiliResponse[]> {
    return this.#http.post<GetBollettiniAssociabiliResponse[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetBollettiniAssociablesToSupplementoDDL`,
      req,
    );
    //return of(TIPOLOGIA_BOLLETTINO);
  }

  getBollettinoNewNumero(req: GetNewNumeroBollettinoRequest): Observable<string> {
    return this.#http.post<string>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetNewNumberBollettino`, req);
    //return of(TIPOLOGIA_BOLLETTINO);
  }

  saveBollettino(req: SaveBollettinoRequest): Observable<SaveBollettinoResponse> {
    return this.#http.post<SaveBollettinoResponse>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/SaveBollettinoAsync`, req);
    //return of(TIPOLOGIA_BOLLETTINO);
  }

  getGallery(req: GetGalleryRequest): Observable<GridData<GetGalleryResponse>> {
    return this.#http.post<GridData<GetGalleryResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetCopertineGallery`, req);
    //return of(TIPOLOGIA_BOLLETTINO);
  }
}
