import { UpdateBollettinoRequest } from '@features/bollettino/creazione-bollettino/models/bollettino-request.type';
import { BollettinoStates } from '@features/bollettino/creazione-bollettino/models/bollettino-states.enum';
import { BollettinoAction } from '@features/ricerca-bollettini/types/bollettino-actions.enum';
import { BollettinoHistoryResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Action } from '@ngrx/store';
import { DownloadService } from '@providers/services/download.service';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
import { NotifService } from '@providers/services/notif.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { SystemActions } from '@store/actions/system.actions';

import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { map, of, switchMap, tap } from 'rxjs';

@Injectable()
export class BollettinoActionsEffects {
  readonly #actions = inject(Actions);
  readonly #downloadService = inject(DownloadService);
  readonly #httpService = inject(BollettinoHttpService);
  readonly #notificationService = inject(NotifService);

  previewPdf$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewPdf),
      switchMap(({ request }) =>
        this.#httpService.saveBollettino(request).pipe(
          map(({ ret_value }) => request.idBurv ?? ret_value),
          map((id) => BollettinoActions.previewPdfById({ id })),
        ),
      ),
    );
  });

  previewPdfById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewPdfById),
      switchMap(({ id }) =>
        this.#httpService.previewPdfById(id).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewPdfSuccess({ response }))),
      ),
    );
  });

  previewHtml$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewHtml),
      switchMap(({ request }) =>
        this.#httpService.saveBollettino(request).pipe(
          map(({ ret_value }) => request.idBurv ?? ret_value),
          map((id) => BollettinoActions.previewPdfById({ id })),
        ),
      ),
    );
  });

  previewHtmlById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewHtmlById),
      switchMap(({ id }) =>
        this.#httpService.previewHtmlById(id).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewHtmlSuccess({ response }))),
      ),
    );
  });

  previewDocx$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewDocx),
      switchMap(({ id }) => this.#httpService.previewDocx(id).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewDocxSuccess({ response })))),
    );
  });

  reportExcel$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.reportExcel),
      switchMap(({ id }) => this.#httpService.reportExcel(id).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.reportExcelSuccess({ response })))),
    );
  });

  download$ = createEffect(
    () => {
      return this.#actions.pipe(
        ofType(BollettinoActions.previewPdfSuccess, BollettinoActions.previewHtmlSuccess, BollettinoActions.previewDocxSuccess),
        tap(({ response }) => this.#downloadService.triggerDownload(response)),
      );
    },
    { dispatch: false },
  );

  deleteBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.deleteBollettino),
      switchMap(({ id, idType, idSubType }) =>
        this.#httpService.deleteBollettino(id, idType, idSubType).pipe(
          map(() => {
            this.#notificationService.addNotification('Bollettino cancellato con successo');
            return BollettinoActions.setActionExecuted({ actionExecuted: true });
          }),
        ),
      ),
    );
  });

  firmaBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.firmaBollettino),
      switchMap(({ id, alias, pin }) =>
        this.#httpService.firmaBollettino(id, alias, pin).pipe(
          map(() => {
            this.#notificationService.addNotification('Firma eseguita con successo');
            return BollettinoActions.setActionExecuted({ actionExecuted: true });
          }),
        ),
      ),
    );
  });

  disassociaAtti$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.disassociaAtti),
      switchMap(({ request }) =>
        this.#httpService.disassociaAtto(request).pipe(
          map(() => {
            this.#notificationService.addNotification('Atto disassociato con successo');
            return BollettinoActions.disassociaAttiSuccess({ attiToRemove: request.idsAtto });
          }),
        ),
      ),
    );
  });

  updateStatus$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.updateStatus),
      switchMap(({ id, request, action }) =>
        this.#httpService.updateStatus(id, request, action).pipe(
          switchMap((response: boolean) => {
            this.#notificationService.addNotification('Stato bollettino aggiornato con successo');
            return [BollettinoActions.updateStatusSuccess({ response }), BollettinoActions.setActionExecuted({ actionExecuted: true })];
          }),
        ),
      ),
    );
  });

  history$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.getBollettinoHistory),
      switchMap(({ id, request }) =>
        this.#httpService.history(id, request).pipe(map((history: BollettinoHistoryResponse[]) => BollettinoActions.getBollettinoHistorySuccess({ history }))),
      ),
    );
  });

  associaAtti$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.associaAtti),
      switchMap(({ idBurv, idsAtti, idSubType, idType }) =>
        this.#httpService.associaAtti(idBurv, idType, idSubType, idsAtti).pipe(
          switchMap(() =>
            this.#httpService.getAttiAssociati(idBurv, idType, idSubType).pipe(
              map((atti) => {
                this.#notificationService.addNotification('Atti associati con successo');
                return BollettinoActions.associaAttiSuccess({ atti });
              }),
            ),
          ),
        ),
      ),
    );
  });

  reorderAtti$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.reorderAtti),
      switchMap(({ idBurv, idType, idSubType, atti }) =>
        this.#httpService.reorderAtti(idBurv, idType, idSubType, atti).pipe(
          switchMap(() =>
            this.#httpService.getAttiAssociati(idBurv, idType, idSubType).pipe(
              map((response) => {
                this.#notificationService.addNotification('Atti riordinati con successo');
                return BollettinoActions.associaAttiSuccess({ atti: response });
              }),
            ),
          ),
        ),
      ),
    );
  });

  defaultOrder$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.resetDefaultOrder),
      switchMap(({ idBurv, idType, idSubType }) =>
        this.#httpService.defaultOrder(idBurv, idType, idSubType).pipe(
          switchMap(() =>
            this.#httpService.getAttiAssociati(idBurv, idType, idSubType).pipe(
              map((response) => {
                this.#notificationService.addNotification('Ordine di default reimpostato con successo');
                return BollettinoActions.associaAttiSuccess({ atti: response });
              }),
            ),
          ),
        ),
      ),
    );
  });

  saveUpdateStatus$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.saveAndUpdateStatus),
      switchMap(({ saveRequest, request, action, id }) => {
        if (BollettinoAction.DaConfermare === action) {
          return this.#httpService.saveBollettino(saveRequest!).pipe(
            map(
              () =>
                ({
                  id: saveRequest!.idBurv!,
                  request: { typeId: saveRequest!.idType!, subTypeId: saveRequest?.idSubType },
                  action: BollettinoAction.DaConfermare,
                }) as UpdateBollettinoRequest,
            ),
          );
        } else {
          return of({ request, action, id } as UpdateBollettinoRequest);
        }
      }),
      switchMap(({ id, request, action }) => {
        const actions: Action[] = [BollettinoActions.updateStatus({ id, request, action })];
        if (BollettinoAction.DaConfermare === action) {
          actions.push(SystemActions.redirect({ url: 'Bollettino/Composizione/' + id }));
          actions.push(BollettinoActions.saveAndUpdateStatusSuccess({ id, statusId: BollettinoStates.DA_CONFERMARE }));
        }

        if (BollettinoAction.Conferma === action) {
          actions.push(SystemActions.redirect({ url: 'gestione-bollettini' }));
          actions.push(BollettinoActions.saveAndUpdateStatusSuccess({ id, statusId: BollettinoStates.DISPONIBILE_FIRMA }));
        }

        return actions;
      }),
    );
  });

  saveAndUpdateSuccess$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.saveAndUpdateStatusSuccess),
      map(({ id }) => BollettinoActions.getBollettinoDetails({ id })),
    );
  });
}
