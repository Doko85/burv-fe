import { Role } from '@models/types/role.type';
import { Store } from '@ngrx/store';
import { selectUserRole } from '@store/selectors/account.selectors';

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { filter, map, take } from 'rxjs';

export const redirectBasedOnRoleGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return store.select(selectUserRole).pipe(
    filter((role): role is Role => !!role), // aspetta che ci sia
    take(1), // poi fai il redirect
    map((role) => {
      const default_firma = router.createUrlTree(['bollettini-da-firmare']);
      const default_inserzionisti = router.createUrlTree(['dashboard-inserzionisti']);
      const default_burv = router.createUrlTree(['dashboard-burv']);

      switch (role.code.toUpperCase()) {
        case 'NEW_FIRMA':
          return default_firma;
        case 'NEW_INSERZIONISTA':
          return default_inserzionisti;
        default:
          return default_burv;
      }
    }),
  );
};

// export const redirectBasedOnRoleGuard: CanActivateFn = () => {
//   const store = inject(Store);
//   const router = inject(Router);

//   return store.select(selectUserRole).pipe(
//     map((role) => {
//       const default_firma = router.createUrlTree(['bollettini-da-firmare']);
//       const default_inserzionisti = router.createUrlTree(['dashboard-inserzionisti']);
//       const default_burv = router.createUrlTree(['dashboard-burv']);

//       if (role) {
//         switch (role?.code.toUpperCase()) {
//           case 'NEW_FIRMA':
//             return new RedirectCommand(default_firma);
//           case 'NEW_INSERZIONISTA':
//             return new RedirectCommand(default_inserzionisti);
//           default:
//             return new RedirectCommand(default_burv);
//         }
//       }
//       return false;
//     }),
//   );
// };
