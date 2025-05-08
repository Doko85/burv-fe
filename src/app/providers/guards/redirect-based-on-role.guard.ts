import { Store } from '@ngrx/store';
// import { selectUser, selectUserRole } from '@store/selectors/account.selectors';
import { selectUserRole } from '@store/selectors/account.selectors';

import { inject } from '@angular/core';
// import { toSignal } from '@angular/core/rxjs-interop';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';

import { map } from 'rxjs';

export const redirectBasedOnRoleGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectUserRole).pipe(
    map((role) => {
      const default_firma = router.createUrlTree(['bollettini-da-firmare']);
      const default_inserzionisti = router.createUrlTree(['dashboard-inserzionisti']);
      const default_burv = router.createUrlTree(['dashboard-burv']);

      // if(!role){
      //   const usera = toSignal(store.select(selectUser));
      //   const user = usera();
      //   if(user && user.roles){
      //     role = user.roles[0];
      //   }

      // }

      switch (role?.code.toUpperCase()) {
        case 'NEW_FIRMA':
          return new RedirectCommand(default_firma);
        case 'NEW_INSERZIONISTA':
          return new RedirectCommand(default_inserzionisti);
        default:
          return new RedirectCommand(default_burv);
      }
    }),
  );
};
