import { AttoUserActions } from '@features/ricerca-atti/models/atto-user-actions.type';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { DownloadService } from '@providers/services/download.service';
import { AttoHttpService } from '@providers/services/http/atto-http.service';
import { NotifService } from '@providers/services/notif.service';
import { AttoActions } from '@store/actions/atto.actions';

import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { exhaustMap, groupBy, map, mergeMap, of, switchMap, tap } from 'rxjs';

@Injectable()
export class AttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(AttoHttpService);
  readonly #downloadService = inject(DownloadService);
  readonly #notifService = inject(NotifService);

  actHistory$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.viewActHistory),
      switchMap(({ request }) => this.#httpService.viewHistory(request).pipe(map((history) => AttoActions.viewActHistorySuccess({ history })))),
    );
  });

  cercaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getCercaAtto),
      switchMap(({ request }) => this.#httpService.getCercaAtto(request).pipe(map((cercaAtto) => AttoActions.getCercaAttoSuccess({ cercaAtto })))),
    );
  });

  attoDetails$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getAttoById),
      switchMap(({ id }) => this.#httpService.getAttoDetail(+id).pipe(map((atto) => AttoActions.getAttoByIdSuccess({ atto })))),
    );
  });

  tariffario$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getTariffario),
      switchMap(() => this.#httpService.getTariffario().pipe(map((tariffario) => AttoActions.getTariffarioSuccess({ tariffario })))),
    );
  });

  validateActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.validateActsAsync),
      exhaustMap(({ ids, numBollettino }) =>
        this.#httpService.validateActsAsync(ids, numBollettino).pipe(
          map(() => {
            let message: string;
            if (ids.length > 1) {
              message = 'Atti validati con successo';
            } else {
              message = 'Atto con codice interno ' + ids[0] + ' validato con successo.';
            }
            this.#notifService.addNotification(message);
            return AttoActions.setActionExecuted({ actionExecuted: { succeded: true, action: AttoUserActions.ValidaMassivo } });
          }),
        ),
      ),
    );
  });

  rejectActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.rejectActsAsync),
      exhaustMap(({ request }) =>
        this.#httpService.rejectActsAsync(request).pipe(
          map(() => {
            let message: string;
            if (request.act_ids.length > 1) {
              message = 'Atti rifiutati con successo';
            } else {
              message = 'Atto con codice interno ' + request.act_ids[0] + ' rifiutato con successo.';
            }
            this.#notifService.addNotification(message);
            return AttoActions.setActionExecuted({ actionExecuted: { succeded: true, action: AttoUserActions.RifiutaMassivo } });
          }),
        ),
      ),
    );
  });

  deleteActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.deleteActsAsync),
      exhaustMap(({ ids }) =>
        this.#httpService
          .deleteActsAsync(ids)
          .pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: { succeded: true, action: AttoUserActions.EliminaMassivo } }))),
      ),
    );
  });

  attachActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.toggleAttachableStatusActsAsync),
      exhaustMap(({ ids }) =>
        this.#httpService.toggleAttachableStatusActsAsync(ids).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: { succeded: true } }))),
      ),
    );
  });

  rejectAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.rejectAct),
      exhaustMap((request) =>
        this.#httpService.rejectActAsync(request.reject_act).pipe(
          map(() => {
            this.#notifService.addNotification('Atto con ' + request.reject_act.id_atto + ' rifiutato con successo.');
            return AttoActions.setActionExecuted({ actionExecuted: { succeded: true, action: AttoUserActions.Rifiuta } });
          }),
        ),
      ),
    );
  });

  deleteAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.deleteAct),
      exhaustMap(({ id }) =>
        this.#httpService
          .deleteActAsync(id)
          .pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: { succeded: true, action: AttoUserActions.Elimina } }))),
      ),
    );
  });

  pdfPreview$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.pDFPreview),
      switchMap((request) =>
        this.#httpService.downloadPDFPreview(request.atto_request, request.attachments).pipe(
          switchMap((response: HttpResponse<Blob>) => {
            if (request.attachments.findIndex((file) => !file.idAllegato) > -1 && request.atto_request.idAtto) {
              return of(AttoActions.getActAttachemnts({ act_id: request.atto_request.idAtto }), AttoActions.pDFPreviewSuccess({ response }));
            } else {
              return of(AttoActions.pDFPreviewSuccess({ response }));
            }
          }),
        ),
      ),
    );
  });

  pdfPreviewById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.pDFPreviewById),
      switchMap(({ id, attachments }) =>
        this.#httpService.downloadPDFPreviewById(id, attachments).pipe(map((response: HttpResponse<Blob>) => AttoActions.pDFPreviewByIdSuccess({ response }))),
      ),
    );
  });

  hTMLPreview$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.hTMLPreview),
      switchMap((request) =>
        this.#httpService.downloadHTMLPreview(request.atto_request, request.attachments).pipe(
          switchMap((response: HttpResponse<Blob>) => {
            if (request.attachments.findIndex((file) => !file.idAllegato) > -1 && request.atto_request.idAtto) {
              return of(AttoActions.getActAttachemnts({ act_id: request.atto_request.idAtto }), AttoActions.hTMLPreviewSuccess({ response }));
            } else {
              return of(AttoActions.hTMLPreviewSuccess({ response }));
            }
          }),
        ),
      ),
    );
  });

  hTMLPreviewById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.hTMLPreviewById),
      switchMap(({ id, attachments }) =>
        this.#httpService
          .downloadHTMLPreviewById(id, attachments)
          .pipe(map((response: HttpResponse<Blob>) => AttoActions.hTMLPreviewByIdSuccess({ response }))),
      ),
    );
  });

  downloadPromulga$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.downloadPromulga),
      switchMap((request) =>
        this.#httpService.downloadPromulga(request.atto_request, request.attachments).pipe(
          switchMap((response: HttpResponse<Blob>) => {
            if (request.attachments.findIndex((file) => !file.idAllegato) > -1 && request.atto_request.idAtto) {
              return of(AttoActions.getActAttachemnts({ act_id: request.atto_request.idAtto }), AttoActions.downloadPromulgaSuccess({ response }));
            } else {
              return of(AttoActions.downloadPromulgaSuccess({ response }));
            }
          }),
        ),
      ),
    );
  });

  downloadAnnesso$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.downloadAnnesso),
      switchMap((request) =>
        this.#httpService
          .downloadAnnesso(request.id_act, request.id_attachment)
          .pipe(map((response: HttpResponse<Blob>) => AttoActions.downloadAnnessoSuccess({ response }))),
      ),
    );
  });

  exportActHistoryExcel$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.exportActHistoryExcel),
      switchMap(({ request }) =>
        this.#httpService.exportActHistoryExcel(request).pipe(map((response: HttpResponse<Blob>) => AttoActions.exportActHistoryExcelSuccess({ response }))),
      ),
    );
  });

  download$ = createEffect(
    () => {
      return this.#actions.pipe(
        ofType(
          AttoActions.downloadPromulgaSuccess,
          AttoActions.hTMLPreviewSuccess,
          AttoActions.hTMLPreviewByIdSuccess,
          AttoActions.pDFPreviewSuccess,
          AttoActions.pDFPreviewByIdSuccess,
          AttoActions.exportActHistoryExcelSuccess,
          AttoActions.downloadAnnessoSuccess,
        ),
        tap(({ response }) => this.#downloadService.triggerDownload(response)),
      );
    },
    { dispatch: false },
  );

  sendAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.sendAct),
      exhaustMap(({ atto, attachments }) =>
        this.#httpService.sendAct(atto, attachments).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: { succeded: true } }))),
      ),
    );
  });

  sendActById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.sendActById),
      exhaustMap(({ id }) =>
        this.#httpService.sendActById(id).pipe(
          map(() => {
            this.#notifService.addNotification('Atto con id ' + id + ' inviato con successo.');
            return AttoActions.setActionExecuted({ actionExecuted: { succeded: true } });
          }),
        ),
      ),
    );
  });

  act_attachments = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getActAttachemnts),
      switchMap((request) =>
        this.#httpService.getActAttachments(request.act_id).pipe(map((act_attachments) => AttoActions.getActAttachemntsSuccess({ act_attachments }))),
      ),
    );
  });

  entiAutocomplete$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getEntiAutocomplete),
      groupBy((a) => a.context),
      mergeMap((group$) =>
        group$.pipe(
          switchMap(({ context, query, filterOnlyCode, type_ente }) =>
            this.#httpService.getEntiAutocomplete(query, filterOnlyCode, type_ente).pipe(
              map((enti_autocomplete) =>
                AttoActions.getEntiAutocompleteSuccess({
                  enti_autocomplete: { [context]: enti_autocomplete },
                }),
              ),
            ),
          ),
        ),
      ),
    );
  });

  struttureAutocomplete$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.getStruttureAutocomplete),
      groupBy((a) => a.context),
      mergeMap((group$) =>
        group$.pipe(
          switchMap(({ context, tipoAtto, filter }) =>
            this.#httpService.getStrutture(tipoAtto, filter).pipe(
              map((strutture_autocomplete) =>
                AttoActions.getStruttureAutocompleteSuccess({
                  strutture_autocomplete: { [context]: strutture_autocomplete },
                }),
              ),
            ),
          ),
        ),
      ),
    );
  });
}
