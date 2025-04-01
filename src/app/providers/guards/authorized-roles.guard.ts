import { Store } from '@ngrx/store';
import { selectUserRole } from '@store/selectors/account.selectors';

import { inject } from '@angular/core';
import { ActivatedRouteSnapshot } from '@angular/router';

import { map } from 'rxjs';

export const authorizedRolesGuard = (route: ActivatedRouteSnapshot) => {
  const store = inject(Store);
  return store.select(selectUserRole).pipe(
    map((role) => {
      const authorizedRoles = route.data['authorizedRoles'] as string[];
      console.log('authorizedRoles', authorizedRoles);
      console.log('roles', role);
      return authorizedRoles.includes(role);
    }),
  );
};
