import { Role } from '@models/types/role.type';
import { User } from '@models/types/user.type';
import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { selectUser, selectUserRole } from '@store/selectors/account.selectors';

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  imports: [CommonModule],
})
export class ProfileComponent {
  readonly store = inject(Store);
  readonly #oidcSecurityService = inject(OidcSecurityService);
  profile$: Observable<User | undefined>;
  selectedRole$: Observable<Role | undefined>;

  constructor() {
    this.profile$ = this.store.select(selectUser);
    this.selectedRole$ = this.store.select(selectUserRole);
  }

  selectRole(newRole: Role) {
    this.store.dispatch(AccountActions.setSelectedRole({ selectedRole: newRole }));
    window.location.href = '/';
  }

  logout() {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('account');
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && key.includes(environment.auth.client_id)) {
        sessionStorage.removeItem(key);
        break;
      }
    }
    this.store.dispatch(AccountActions.logout());
    this.#oidcSecurityService.logoffAndRevokeTokens();
    window.location.href = '/';
  }
}
