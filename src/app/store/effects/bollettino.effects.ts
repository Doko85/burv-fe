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

  tipoBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTipologiaBollettinoCreate),
      switchMap(() =>
        this.#httpService
          .getTipologiaBollettinoCreate()
          .pipe(map((tipologiaBollettinoCreate) => BollettinoActions.getTipologiaBollettinoCreateSuccess({ tipologiaBollettinoCreate }))),
      ),
    );
  });

  copertina$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getCopertinaBollettino),
      switchMap((request) =>
        this.#httpService
          .getCopertinaBollettino(request.getCopertinaRequest)
          .pipe(map((copertinaBollettino) => BollettinoActions.getCopertinaBollettinoSuccess({ copertinaBollettino }))),
      ),
    );
  });

  bollettiniAssociabili$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getBollettiniAssociabili),
      switchMap((request) =>
        this.#httpService
          .getBollettiniAssociabili(request.getBollettiniAssociabiliRequest)
          .pipe(map((bollettiniAssociabili) => BollettinoActions.getBollettiniAssociabiliSuccess({ bollettiniAssociabili }))),
      ),
    );
  });

  numeroBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getBollettinoNewNumero),
      switchMap((request) =>
        this.#httpService
          .getBollettinoNewNumero(request.getNewNumeroBollettinoRequest)
          .pipe(map((newNumeroBollettino) => BollettinoActions.getBollettinoNewNumeroSuccess({ newNumeroBollettino }))),
      ),
    );
  });

  saveBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.saveBollettino),
      switchMap((request) =>
        this.#httpService
          .saveBollettino(request.saveBollettinoRequest)
          .pipe(map((saveBollettinoResponse) => BollettinoActions.saveBollettinoSuccess({ saveBollettinoResponse }))),
      ),
    );
  });

  getGallery$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getGallery),
      switchMap((request) =>
        this.#httpService.getGallery(request.getGalleryRequest).pipe(map((getGalleryResponse) => BollettinoActions.getGallerySuccess({ getGalleryResponse }))),
      ),
    );
  });
}
