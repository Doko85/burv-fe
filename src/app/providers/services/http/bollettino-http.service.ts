import { BOLLETTINI_DA_FIRMARE } from '@data/bollettini-da-firmare';
import { TIPOLOGIA_BOLLETTINO } from '@data/tipologia-bollettino';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BollettinoHttpService {
  getBollettiniDaFirmare(request: BollettinoDaFirmareRequest): Observable<GridData<BollettinoDaFirmare>> {
    console.log(request);
    return of(BOLLETTINI_DA_FIRMARE);
  }

  getTipologiaBollettino(): Observable<ListItem[]> {
    return of(TIPOLOGIA_BOLLETTINO);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getSottoTipoBollettino(idTipoBollettin: number): Observable<ListItem[]> {
    return of(TIPOLOGIA_BOLLETTINO);
  }
}
