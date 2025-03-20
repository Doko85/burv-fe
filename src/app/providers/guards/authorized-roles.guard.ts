import { inject } from "@angular/core";
import { ActivatedRouteSnapshot } from "@angular/router";
import { Store } from "@ngrx/store";
import { map } from "rxjs";

import { selectUserRoles } from "@store/selectors/account.selectors";

export const authorizedRolesGuard = (route: ActivatedRouteSnapshot) => {
    const store = inject(Store);
    return store.select(selectUserRoles).pipe(
        map(roles => {
            const authorizedRoles = route.data['authorizedRoles'] as Array<string>;
            console.log('authorizedRoles', authorizedRoles);
            console.log('roles', roles);
            return roles.some(role => authorizedRoles.includes(role));
        })
    );
}