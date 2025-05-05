import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { UserHttpService } from '@providers/services/http/user-http.service';
import { AccountActions } from '@store/actions/account.actions';
import { selectUser, selectUserMenu, selectUserRole } from '@store/selectors/account.selectors';

import { inject, Injectable } from '@angular/core';

import { filter, map, switchMap, withLatestFrom } from 'rxjs';

@Injectable()
export class AccountEffects {
  readonly #actions = inject(Actions);
  readonly #store = inject(Store);
  readonly #httpService = inject(UserHttpService);

  profile$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.getProfile),
      withLatestFrom(this.#store.select(selectUser)),
      filter(([, user]) => !user),
      switchMap(() => this.#httpService.getUser().pipe(map((user) => AccountActions.getProfileSuccess({ user })))),
    );
  });

  menu$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AccountActions.getMenu, AccountActions.setSelectedRole),
      withLatestFrom(this.#store.select(selectUserMenu), this.#store.select(selectUserRole)),
      filter(([action, menu]) => {
        // Ricarico il menu se è stato fatto il dispatch del menu e il menu non è valorizzato
        if (action.type === AccountActions.getMenu.type) {
          return !menu || menu.length === 0;
        }

        // Ricarico il menu se ho cambiato il ruolo
        if (action.type === AccountActions.setSelectedRole.type) {
          return true;
        }

        return false; // fallback
      }),
      switchMap(() => this.#httpService.getMenu().pipe(map((menu) => AccountActions.getMenuSuccess({ menu })))),
    );
  });
}
