import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { map, tap } from 'rxjs';

export const authGuard: CanActivateFn = () => {
  const oidc = inject(OidcSecurityService);
  const store = inject(Store);
  const router = inject(Router);

  return oidc.checkAuth().pipe(
    tap(({ isAuthenticated }) => {
      if (isAuthenticated) {
        store.dispatch(AccountActions.getProfile());
        store.dispatch(AccountActions.getMenu());
      }
    }),
    map(({ isAuthenticated }) => {
      if (!isAuthenticated) {
        router.navigate(['/unauthorized']);
        return false;
      }
      return true;
    }),
  );
};
