import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

import { storicoAtti } from './mock-data/ricerca-atti.data';

@Injectable({
  providedIn: 'root',
})
export class AttoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  // getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>>{
  //     return this.#http.post<GridData<StoricoAtto>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/GetStoricoAtto`, consultaStoricoRequest);
  // }

  // getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>>{
  //     return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/CercaAtto`, cercaAttoRequest);
  // }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>> {
    return of({
      totalCount: storicoAtti.length,
      values: storicoAtti,
    });
  }

  getTariffario(): Observable<TariffarioGenericoAtto> {
    return this.#http.get<TariffarioGenericoAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTariffario`);
  }

  getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>> {
    return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttiAsync`, cercaAttoRequest);
  }
}
