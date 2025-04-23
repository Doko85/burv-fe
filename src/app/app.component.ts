import { LoaderComponent } from '@components/core/loader/loader.component';
import { HeaderComponent } from '@components/layout/header/header.component';
import { MenuComponent } from '@components/layout/menu/menu.component';
import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';
import { selectUserMenu } from '@store/selectors/account.selectors';

import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type WindowEnv = Window & typeof globalThis & { env: unknown };

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [AsyncPipe, RouterOutlet, HeaderComponent, MenuComponent, LoaderComponent],
})
export class AppComponent {
  title = 'EOS_880Burv_FE';

  readonly store = inject(Store);
  menu$: Observable<MenuItem[]>;

  constructor() {
    console.log(environment);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)['env'] = undefined;
    this.store.dispatch(AccountActions.getMenu());
    this.menu$ = this.store.select(selectUserMenu);
  }
}
