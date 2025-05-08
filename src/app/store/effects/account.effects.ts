import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UserHttpService } from '@providers/services/http/user-http.service';
import { AccountActions } from '@store/actions/account.actions';

import { inject, Injectable } from '@angular/core';

import { map, switchMap } from 'rxjs';

@Injectable()
export class AccountEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(UserHttpService);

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
}
