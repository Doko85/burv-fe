import { Role } from '@models/types/role.type';
import { User } from '@models/types/user.type';
import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { selectUser, selectUserRole } from '@store/selectors/account.selectors';

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  imports: [CommonModule],
})
export class ProfileComponent {
  readonly store = inject(Store);
  profile$: Observable<User | undefined>;
  selectedRole$: Observable<Role | undefined>;

  constructor() {
    this.store.dispatch(AccountActions.getProfile());
    this.profile$ = this.store.select(selectUser);
    this.selectedRole$ = this.store.select(selectUserRole);
  }

  selectRole(newRole: Role) {
    console.log('newRole', newRole);
    this.store.dispatch(AccountActions.setSelectedRole({ selectedRole: newRole }));
  }

  logout() {
    console.log('Logout');
  }
}
