import { inject } from "@angular/core";
import { ActivatedRouteSnapshot } from "@angular/router";
import { Store } from "@ngrx/store";
import { filter, map } from "rxjs";

import { selectUserRole } from "@store/selectors/account.selectors";
import { Role } from "@models/types/role.type";

export const authorizedRolesGuard = (route: ActivatedRouteSnapshot) => {
    const store = inject(Store);
    return store.select(selectUserRole).pipe(
        filter((role: Role | undefined): role is Role => !!role),
        map((role: Role): boolean => {
            const authorizedRoles = route.data['authorizedRoles'] as string[];
            console.log('authorizedRoles', authorizedRoles);
            console.log('roles', role);
            return authorizedRoles.includes(role.code);
        })
    );
}