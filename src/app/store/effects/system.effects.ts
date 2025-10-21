import { Actions, createEffect, ofType } from '@ngrx/effects';
import { SystemActions } from '@store/actions/system.actions';

import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { tap } from 'rxjs';

@Injectable()
export class SystemEffects {
  readonly #actions = inject(Actions);
  readonly #router = inject(Router);

  redirect$ = createEffect(
    () => {
      return this.#actions.pipe(
        ofType(SystemActions.redirect),
        tap(({ url }) => this.#router.navigateByUrl(url)),
      );
    },
    { dispatch: false },
  );
}
