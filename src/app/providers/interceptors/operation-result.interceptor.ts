/* eslint-disable @typescript-eslint/no-explicit-any */
import { IOperationResult } from '@models/types/operation-result.type';
import { NotifService } from '@providers/services/notif.service';

import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';

import { catchError, map } from 'rxjs';

export const operationResultInterceptor: HttpInterceptorFn = (req, next) => {
  const notifService = inject(NotifService);

  return next(req).pipe(
    map((event) => {
      if (event instanceof HttpResponse) {
        const body: IOperationResult<any> = event.body as IOperationResult<any>;

        if (body && 'code' in body && 'data' in body) {
          if (body.code !== 'OK') {
            notifService.addNotification(body.value ?? 'Errore nella comunicazione con il server', 'danger', 100000000);
          }
          return event.clone({ body: body.data });
        }
      }

      return event;
    }),
    catchError((error: any) => {
      notifService.addNotification('Errore nella comunicazione con il server', 'danger');
      throw error; // qui lasciamo l’errore generico passare
    }),
  );
};
