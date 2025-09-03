import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectStatiBollettino } from '@store/selectors/bollettino.selector';

import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { map, of, switchMap, withLatestFrom } from 'rxjs';

@Injectable()
export class BollettinoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(BollettinoHttpService);
  readonly #store = inject(Store);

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

  tipologiaBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTipologiaBollettino),
      switchMap(({ idtypebollettino }) =>
        this.#httpService
          .getTipologiaBollettino(idtypebollettino)
          .pipe(map((tipologiaBollettino) => BollettinoActions.getTipologiaBollettinoSuccess({ tipologiaBollettino }))),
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

  attiAssociabili$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getAttiAssociabili),
      switchMap(({ request }) =>
        this.#httpService.getAttiAssociabili(request).pipe(map((attiAssociabili) => BollettinoActions.getAttiAssociabiliSuccess({ attiAssociabili }))),
      ),
    );
  });

  tipoAttoAssiciabili$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTipoAttoAssociabili),
      switchMap(({ request }) =>
        this.#httpService.getTipoAttoAssociabili(request).pipe(map((tipologiaAtti) => BollettinoActions.getTipoAttoAssociabiliSuccess({ tipologiaAtti }))),
      ),
    );
  });

  getTrimestri$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTrimestri),
      switchMap(() => this.#httpService.getTrimestri().pipe(map((trimestri) => BollettinoActions.getTrimestriSuccess({ trimestri })))),
    );
  });

  states$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getStatiBollettino),
      withLatestFrom(this.#store.select(selectStatiBollettino)),
      switchMap(([, statiBollettino]) => {
        if (statiBollettino?.length) {
          return of(BollettinoActions.getStatiBollettinoSuccess({ statiBollettino }));
        } else {
          return this.#httpService.getStatiBollettino().pipe(map((statiBollettino) => BollettinoActions.getStatiBollettinoSuccess({ statiBollettino })));
        }
      }),
    );
  });

  bollettini$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getRicercaBollettini),
      switchMap(({ request }) =>
        this.#httpService.getRicercaBollettini(request).pipe(map((ricercaBollettini) => BollettinoActions.getRicercaBollettiniSuccess({ ricercaBollettini }))),
      ),
    );
  });

  previewPdfById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewPdfById),
      switchMap(({ bollettino }) =>
        this.#httpService.previewPdfById(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewPdfSuccess({ response }))),
      ),
    );
  });

  previewHtmlById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewHtmlById),
      switchMap(({ bollettino }) =>
        this.#httpService.previewHtmlById(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewHtmlSuccess({ response }))),
      ),
    );
  });
}
