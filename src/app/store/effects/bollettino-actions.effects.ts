import { Actions, createEffect, ofType } from '@ngrx/effects';
import { DownloadService } from '@providers/services/download.service';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';

import { HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { map, switchMap, tap } from 'rxjs';
import { AttoActions } from '@store/actions/atto.actions';
import { NotifService } from '@providers/services/notif.service';

@Injectable()
export class BollettinoActionsEffects {
  readonly #actions = inject(Actions);
  readonly #downloadService = inject(DownloadService);
  readonly #httpService = inject(BollettinoHttpService);
  readonly #notificationService = inject(NotifService);

  previewPdf$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewPdf),
      switchMap(({ bollettino }) =>
        this.#httpService.previewPdf(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewPdfSuccess({ response }))),
      ),
    );
  });

  previewHtml$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewHtml),
      switchMap(({ bollettino }) =>
        this.#httpService.previewHtml(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewHtmlSuccess({ response }))),
      ),
    );
  });

  previewDocx$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.previewDocx),
      switchMap(({ bollettino }) =>
        this.#httpService.previewDocx(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.previewDocxSuccess({ response }))),
      ),
    );
  });

  reportExcel$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.reportExcel),
      switchMap(({ bollettino }) =>
        this.#httpService.reportExcel(bollettino).pipe(map((response: HttpResponse<Blob>) => BollettinoActions.reportExcelSuccess({ response }))),
      ),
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

  
  firmaBollettino$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(BollettinoActions.firmaBollettino),
      switchMap(({ id, alias, pin }) => this.#httpService.firmaBollettino(id, alias, pin).pipe(map(() => {
        this.#notificationService.addNotification("Firma eseguita con successo");
        return AttoActions.setActionExecuted({ actionExecuted: true })
      }))),
    );
  });
}
