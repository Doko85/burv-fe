import { Role } from '@models/types/role.type';
import { Store } from '@ngrx/store';
import { selectUserRole } from '@store/selectors/account.selectors';

import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserSessionService {
  #selectedRole?: Role;
  readonly #store = inject(Store);

  constructor() {
    this.#store.select(selectUserRole).subscribe({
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

  selectedRole(): Role | undefined {
    return this.#selectedRole;
  }
}
