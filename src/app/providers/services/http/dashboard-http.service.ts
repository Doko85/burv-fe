import { DASHBOARD_CONFIG } from '@features/dashboard/configs/dashboard.config';
import { DashboardBollettiniFilter, DashboardCounterFilter } from '@models/types/dashboard-counter-filter.type';
import { DashboardBollettiniType, DashboardData, DashboardDataItem } from '@models/types/dashboard-data.type';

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

  dashboardBollettiniData(body: DashboardBollettiniFilter): Observable<DashboardBollettiniType[]> {
    return this.#http.post<DashboardBollettiniType[]>(
      `${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Bollettini/GetBollettiniDashBoardCounter`,
      body,
    );
  }
}
