import { Store } from '@ngrx/store';
import { selectUser } from '@store/selectors/account.selectors';

import { inject } from '@angular/core';

export const loggedGuard = () => {
  const store = inject(Store);
  return store.select(selectUser);
};
