import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AttoHttpService } from '@providers/services/http/atto-http.service';
import { AttoActions } from '@store/actions/atto.actions';

import { inject, Injectable } from '@angular/core';

import { map, switchMap } from 'rxjs';

@Injectable()
export class AttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(AttoHttpService);

  storicoAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getStoricoAtto),
      switchMap((consultaStoricoRequest) =>
        this.#httpService.getStoricoAtto(consultaStoricoRequest).pipe(map((storicoAtto) => AttoActions.getStoricoAttoSuccess({ storicoAtto }))),
      ),
    );
  });

  cercaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getCercaAtto),
      switchMap((cercaAttoRequest) =>
        this.#httpService.getCercaAtto(cercaAttoRequest).pipe(
          map((cercaAtto) => {
            console.log(cercaAtto);
            return AttoActions.getCercaAttoSuccess({ cercaAtto });
          }),
        ),
      ),
    );
  });

  tariffario$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getTariffario),
      switchMap(() =>
        this.#httpService.getTariffario().pipe(
          map((tariffario) => {
            return AttoActions.getTariffarioSuccess({ tariffario });
          }),
        ),
      ),
    );
  });
}
