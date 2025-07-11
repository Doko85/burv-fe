import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserHttpService } from '@providers/services/http/user-http.service';
import { AccountActions } from '@store/actions/account.actions';

import { inject, Injectable } from '@angular/core';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { map, switchMap, tap } from 'rxjs';

@Injectable()
export class AccountEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(UserHttpService);
  readonly #oidcSecurityService = inject(OidcSecurityService);

  profile$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.getProfile),
      switchMap(() => this.#httpService.getUser().pipe(map((user) => AccountActions.getProfileSuccess({ user })))),
    );
  });

  profileSuccess$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.getProfileSuccess),
      map(() => AccountActions.getMenu()),
    );
  });

  menu$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.getMenu),
      switchMap(() => this.#httpService.getMenu().pipe(map((menu) => AccountActions.getMenuSuccess({ menu })))),
    );
  });

  logout$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.logout),
      switchMap(() => this.#httpService.logout().pipe(map(() => AccountActions.logoutSuccess()))),
    );
  });

  logoutSuccess$ = createEffect(
    () => {
      return this.#actions.pipe(
        ofType(AccountActions.logoutSuccess),
        tap(() => {
          sessionStorage.removeItem('access_token');
          sessionStorage.removeItem('account');
          for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            if (key && key.includes(environment.auth.client_id)) {
              sessionStorage.removeItem(key);
              break;
            }
          }
          this.#oidcSecurityService.logoffAndRevokeTokens();
          window.location.href = '/';
        }),
      );
    },
    { dispatch: false },
  );
}
