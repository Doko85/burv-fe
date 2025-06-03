import { DASHBOARD_CONFIG } from '@features/dashboard/configs/dashboard.config';
import { DashboardCounterFilter } from '@models/types/dashboard-counter-filter.type';
import { DashboardData, DashboardDataItem } from '@models/types/dashboard-data.type';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DashboardHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  data(mode: number): Observable<DashboardData> {
    switch (mode) {
      case 1:
        return this.dashboardMockData();
      // case 2:
      //   return this.gestioneInserzioniData();
      // case 3:
      //   return this.gestioneBollettiniData();
      default:
        return of();
    }
  }

  dashboardData(body: DashboardCounterFilter): Observable<DashboardDataItem[]> {
    return this.#http.post<DashboardDataItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetDashboardCounter`, body);
  }

  dashboardMockData(): Observable<DashboardData> {
    return of(DASHBOARD_CONFIG['dashboard_burv']);
  }

  // gestioneInserzioniData(): Observable<DashboardData> {
  //   return of({
  //     inserzioni: {
  //       BOZZA: 5,
  //       INVIATI: 5,
  //       RIFIUTATI: 20,
  //     },
  //   });
  // }
  // gestioneBollettiniData(): Observable<DashboardData> {
  //   return of({
  //     bollettini: {
  //       BOZZA: 5,
  //       DA_CONFERMARE: 3,
  //       DA_FIRMARE: 2,
  //       FIRMATI: 45,
  //       PUBBLICATI: 40,
  //     },
  //   });
  // }
}
