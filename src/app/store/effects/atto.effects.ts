import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AttoHttpService } from '@providers/services/http/atto-http.service';
import { AttoActions } from '@store/actions/atto.actions';

import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { exhaustMap, map, switchMap, tap } from 'rxjs';

@Injectable()
export class AttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(AttoHttpService);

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
        this.#httpService.validateActsAsync(ids, numBollettino).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true }))),
      ),
    );
  });

  rejectActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.rejectActsAsync),
      exhaustMap(({ ids }) => this.#httpService.rejectActsAsync(ids).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });

  deleteActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.deleteActsAsync),
      exhaustMap(({ ids }) => this.#httpService.deleteActsAsync(ids).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });

  attachActs$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.toggleAttachableStatusActsAsync),
      exhaustMap(({ ids }) => this.#httpService.toggleAttachableStatusActsAsync(ids).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });

  rejectAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.rejectAct),
      exhaustMap((request) => this.#httpService.rejectActAsync(request.reject_act).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });

  deleteAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.deleteAct),
      exhaustMap(({ id }) => this.#httpService.deleteActAsync(id).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });

  pdfPreview$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.pDFPreview),
      switchMap((request) =>
        this.#httpService
          .downloadPDFPreview(request.atto_request, request.attachments)
          .pipe(map((response: HttpResponse<Blob>) => AttoActions.pDFPreviewSuccess({ response }))),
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
        this.#httpService
          .downloadHTMLPreview(request.atto_request, request.attachments)
          .pipe(map((response: HttpResponse<Blob>) => AttoActions.hTMLPreviewSuccess({ response }))),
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
        this.#httpService
          .downloadPromulga(request.atto_request, request.attachments)
          .pipe(map((response: HttpResponse<Blob>) => AttoActions.downloadPromulgaSuccess({ response }))),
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
        tap(({ response }) => triggerDownload(response)),
      );
    },
    { dispatch: false },
  );

  sendAct$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.sendAct),
      exhaustMap(({ atto, attachments }) =>
        this.#httpService.sendAct(atto, attachments).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true }))),
      ),
    );
  });

  sendActById$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(AttoActions.sendActById),
      exhaustMap(({ id }) => this.#httpService.sendActById(id).pipe(map(() => AttoActions.setActionExecuted({ actionExecuted: true })))),
    );
  });
}

function triggerDownload(response: HttpResponse<Blob>): void {
  const a = document.createElement('a');
  const objectUrl = URL.createObjectURL(response.body as Blob);
  a.href = objectUrl;
  a.download = response.headers.get('content-disposition')?.split(';')[1].split('=')[1] ?? `downloaded_file.${response.body?.type.split('/')[1]}`;
  a.click();
  URL.revokeObjectURL(objectUrl);
}
