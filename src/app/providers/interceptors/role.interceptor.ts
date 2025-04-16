import { Store } from '@ngrx/store';
import { selectUserRole } from '@store/selectors/account.selectors';

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

export const roleInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store);
  const userRoleSignal = toSignal(store.select(selectUserRole));

  return next(
    req.clone({
      setHeaders: {
        Role: userRoleSignal()?.code.toString() || 'New_Amministratore',
      },
    }),
  );
};
