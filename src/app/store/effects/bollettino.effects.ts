import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectTipologiaBollettino } from '@store/selectors/bollettino.selector';

import { inject, Injectable } from '@angular/core';

import { filter, map, switchMap, withLatestFrom } from 'rxjs';

@Injectable()
export class BollettinoEffects {
  readonly #actions = inject(Actions);
  readonly #store = inject(Store);
  readonly #httpService = inject(BollettinoHttpService);

  bollettiniDaFirmare$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getBollettiniDaFirmare),
      switchMap((bollettiniDaFirmareRequest) =>
        this.#httpService
          .getBollettiniDaFirmare(bollettiniDaFirmareRequest)
          .pipe(map((bollettiniDaFirmare) => BollettinoActions.getBollettiniDaFirmareSuccess({ bollettiniDaFirmare }))),
      ),
    );
  });

  cercaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTipologiaBollettino),
      withLatestFrom(this.#store.select(selectTipologiaBollettino)),
      filter(([, tipologiaBollettino]) => !tipologiaBollettino),
      switchMap(() =>
        this.#httpService.getTipologiaBollettino().pipe(map((tipologiaBollettino) => BollettinoActions.getTipologiaBollettinoSuccess({ tipologiaBollettino }))),
      ),
    );
  });

  sottoTipoBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getSottoTipoBollettino),
      switchMap((request) =>
        this.#httpService
          .getSottoTipoBollettino(request.idTipoBollettino)
          .pipe(map((sottoTipoBollettino) => BollettinoActions.getSottoTipoBollettinoSuccess({ sottoTipoBollettino }))),
      ),
    );
  });
}
