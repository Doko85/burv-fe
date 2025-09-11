import { DashboardBollettiniFilter, DashboardCounterFilter } from '@models/types/dashboard-counter-filter.type';
import { DashboardBollettiniType, DashboardDataItem } from '@models/types/dashboard-data.type';
import { DashboardHttpService } from '@providers/services/http/dashboard-http.service';

import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

import { map, Observable } from 'rxjs';

// export const dashboardDataReolver: ResolveFn<DashboardData> = (route: ActivatedRouteSnapshot) => {
//   const httpService = inject(DashboardHttpService);
//   const mode = route.data['mode'] as number;
//   return httpService.data(mode);
// };

export const dashboardInserzioniResolver: ResolveFn<Observable<DashboardDataItem[]>> = (route: ActivatedRouteSnapshot) => {
  const http = inject(DashboardHttpService);
  const filter = route.data['filter'].inserzioni as DashboardCounterFilter;

  return http.dashboardData(filter);
};

export const dashboardBollettiniResolver: ResolveFn<Observable<DashboardBollettiniType[]>> = (route: ActivatedRouteSnapshot) => {
  const http = inject(DashboardHttpService);
  const filter = route.data['filter'].bollettini as DashboardBollettiniFilter;

  return http.dashboardBollettiniData(filter);
};

export const dashboardDataResolver: ResolveFn<Observable<DashboardDataItem | undefined>> = (route: ActivatedRouteSnapshot) => {
  const http = inject(DashboardHttpService);
  const filter = route.data['filter'] as DashboardCounterFilter;

  if (!filter) {
    throw new Error('Filter is required for dashboard data resolution');
  }

  const data = http.dashboardData(route.data['filter'] as DashboardCounterFilter);

  let response: Observable<DashboardDataItem | undefined>;

  if (filter.key) {
    response = data.pipe(map((items) => items.find((item) => item.key === filter.key)));
  } else {
    response = data.pipe(map((items) => items[0]));
  }

  return response;
};
