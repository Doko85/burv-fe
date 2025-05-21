import { Role } from '@models/types/role.type';
import { Store } from '@ngrx/store';
import { selectUserRole } from '@store/selectors/account.selectors';

import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class UserSessionService {
  #selectedRole?: Role;
  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);
  constructor() {
    this.#store
      .select(selectUserRole)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (ruolo: Role | undefined): void => {
          if (ruolo) {
            this.#selectedRole = ruolo;
          }
        },
      });
  }

  userHasFunctionality(func: string): boolean {
    return this.#selectedRole?.functionalities.includes(func) ?? false;
  }

  userHasFunctionalities(funcs: string[]): boolean {
    for (const func of funcs) {
      if (this.userHasFunctionality(func)) {
        return true;
      }
    }
    return false;
  }
}
