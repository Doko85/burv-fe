import { GetBollettiniAssociabiliResponse } from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import { SaveBollettinoRequest } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { CreazioneBollettinoRequestProviderService } from '@features/bollettino/creazione-bollettino/services/creazione-bollettino-request-provider.service';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Action, Store } from '@ngrx/store';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectBollettino, selectRicercaBollettini, selectStatiBollettino } from '@store/selectors/bollettino.selector';

import { inject, Injectable } from '@angular/core';

import { forkJoin, map, Observable, of, switchMap, withLatestFrom } from 'rxjs';

@Injectable()
export class BollettinoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(BollettinoHttpService);
  readonly #requestService = inject(CreazioneBollettinoRequestProviderService);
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
      switchMap(({ request }) =>
        this.#httpService
          .getBollettiniAssociabili(request)
          .pipe(map((bollettiniAssociabili) => BollettinoActions.getBollettiniAssociabiliSuccess({ bollettiniAssociabili }))),
      ),
    );
  });

  saveBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.saveBollettino),
      withLatestFrom(this.#store.select(selectBollettino)),
      map(([{ saveBollettinoRequest }, details]) => {
        const trimestre = details && details.trimestre && typeof details?.trimestre === 'string' ? details?.trimestre : saveBollettinoRequest.trimestre;
        return {
          ...saveBollettinoRequest,
          ...details,
          trimestre: saveBollettinoRequest.idType !== 2 ? undefined : trimestre,
        } as SaveBollettinoRequest;
      }),
      switchMap((request) =>
        this.#httpService.saveBollettino(request).pipe(map((saveBollettinoResponse) => BollettinoActions.saveBollettinoSuccess({ saveBollettinoResponse }))),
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

  tipoAttoAssociabili$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getTipoAttoAssociabili),
      switchMap(({ request }) =>
        this.#httpService.getTipoAttoAssociabili(request).pipe(map((tipologiaAtti) => BollettinoActions.getTipoAttoAssociabiliSuccess({ tipologiaAtti }))),
      ),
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

  bollettinoDetails$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getBollettinoDetails),
      withLatestFrom(this.#store.select(selectRicercaBollettini)),
      map(([{ id }, bollettini]) => ({ id, bollettino: bollettini?.values.find((b) => b.id === Number(id)) })),
      switchMap(({ id, bollettino }) =>
        this.#httpService.getBollettinoDetails(id, bollettino).pipe(
          switchMap((bollettino) => {
            const { tipoBollettinoId, dataPubblicazione, sottoTipoBollettinoId } = bollettino;
            const getCopertinaRequest = this.#requestService.getCoverRequest(tipoBollettinoId, sottoTipoBollettinoId);
            const sources = {
              bollettino: of(bollettino),
              coverTypes: this.#httpService.getCopertinaBollettino(getCopertinaRequest),
              types: this.#httpService.getTipologiaBollettino(tipoBollettinoId),
              subTypes: of(null) as Observable<SottoTipologiaBollettino[] | null>,
              bollettiniAssociabili: of(null) as Observable<GetBollettiniAssociabiliResponse[] | null>,
            };

            if (tipoBollettinoId === 2) {
              // Supplemento
              sources.subTypes = this.#httpService.getSottoTipoBollettino(tipoBollettinoId, sottoTipoBollettinoId);
              const bollettiniAssociabiliRequest = this.#requestService.getBollettiniAssociabiliRequest(
                dataPubblicazione.toString(),
                sottoTipoBollettinoId,
                id,
              );
              sources.bollettiniAssociabili = this.#httpService.getBollettiniAssociabili(bollettiniAssociabiliRequest);
            }

            return forkJoin(sources);
          }),
          switchMap(({ bollettino, coverTypes, types, subTypes, bollettiniAssociabili }) => {
            const actions: Action[] = [
              BollettinoActions.getBollettinoDetailsSuccess({ bollettino }),
              BollettinoActions.getCopertinaBollettinoSuccess({ copertinaBollettino: coverTypes }),
              BollettinoActions.getTipologiaBollettinoSuccess({ tipologiaBollettino: types }),
            ];

            if (bollettino.tipoBollettinoId === 2 && subTypes && bollettiniAssociabili) {
              actions.push(BollettinoActions.getSottoTipoBollettinoSuccess({ sottoTipoBollettino: subTypes }));
              actions.push(BollettinoActions.getBollettiniAssociabiliSuccess({ bollettiniAssociabili }));
            }
            return actions;
          }),
        ),
      ),
    );
  });
}
