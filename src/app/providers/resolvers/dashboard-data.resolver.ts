import { DashboardData } from '@models/types/dashboard-data.type';
import { DashboardHttpService } from '@providers/services/http/dashboard-http.service';

import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

export const dashboardDataReolver: ResolveFn<DashboardData> = (route: ActivatedRouteSnapshot) => {
  const httpService = inject(DashboardHttpService);
  const mode = route.data['mode'] as number;
  return httpService.data(mode);
};
