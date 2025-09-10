/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { IOperationResult } from '@models/types/operation-result.type';
import { Store } from '@ngrx/store';
import { NotifService } from '@providers/services/notif.service';
import { AccountActions } from '@store/actions/account.actions';

import { HttpErrorResponse, HttpInterceptorFn, HttpResponse, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';

import { DialogService } from 'primeng/dynamicdialog';
import { catchError, map } from 'rxjs';

export const operationResultInterceptor: HttpInterceptorFn = (req, next) => {
  const notifService = inject(NotifService);
  const dialogService = inject(DialogService);
  const store = inject(Store);

  return next(req).pipe(
    map((event) => {
      if (event instanceof HttpResponse) {
        const body: IOperationResult<any> = event.body as IOperationResult<any>;

        // if (body.value && req.method !== 'GET') {
        //   notifService.addNotification(body.value, 'success');
        // }

        return event.clone({ body: body.data });
      }

      return event;
    }),
    catchError((errorResponse: HttpErrorResponse) => {
      const { error, status } = errorResponse;
      const message = error.Value ?? 'Si è verificato un errore di comunicazione con il server';

      if (status === HttpStatusCode.Unauthorized) {
        dialogService.open(ConfirmDialogComponent, {
          data: {
            message,
            confirm: () => {
              store.dispatch(AccountActions.logout());
            },
            confirmLabe: 'Esci',
            showReject: false,
          },
          header: 'Errore di accesso',
        });

        throw error;
      }

      notifService.addNotification(message, 'danger');
      throw error; // qui lasciamo l’errore generico passare
    }),
  );
};
