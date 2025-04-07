import { User } from '@models/types/user.type';
import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { selectUser } from '@store/selectors/account.selectors';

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

  constructor() {
    this.store.dispatch(AccountActions.getProfile());
    this.profile$ = this.store.select(selectUser);
  }

  logout() {
    console.log('Logout');
  }
}
