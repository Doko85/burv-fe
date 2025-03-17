import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from "@angular/router";
import { DashboardData } from "@models/types/dashboard-data.type";
import { DashboardHttpService } from "@providers/services/http/dashboard-http.service";

export const dashboardDataReolver: ResolveFn<DashboardData> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot, mode: number) => {
    const httpService = inject(DashboardHttpService);
    return httpService.data(mode);
}

/*

export const dashboardDataReolver: ResolveFn<DashboardData> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot, mode: number) => {
    const httpService = inject(DashboardHttpService);
    return httpService.data(mode);
}
*/