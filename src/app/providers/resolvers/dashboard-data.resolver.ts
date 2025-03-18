import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from "@angular/router";
import { DashboardData } from "@models/types/dashboard-data.type";
import { DashboardHttpService } from "@providers/services/http/dashboard-http.service";

export const dashboardDataReolver: ResolveFn<DashboardData> = (route: ActivatedRouteSnapshot) => {
    const httpService = inject(DashboardHttpService);
    const mode = route.data['mode'] as number;
    return httpService.data(mode);
}