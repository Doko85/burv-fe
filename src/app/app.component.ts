import { LoaderComponent } from '@components/core/loader/loader.component';
import { HeaderComponent } from '@components/layout/header/header.component';
import { MenuComponent } from '@components/layout/menu/menu.component';
import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Store } from '@ngrx/store';
import { AuthService } from '@providers/services/auth.service';
import { AccountActions } from '@store/actions/account.actions';
import { selectUserMenu } from '@store/selectors/account.selectors';

import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type WindowEnv = Window & typeof globalThis & { env: unknown };

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [AsyncPipe, RouterOutlet, HeaderComponent, MenuComponent, LoaderComponent],
  providers: [OidcSecurityService],
})
export class AppComponent {
  title = 'EOS_880Burv_FE';

  readonly store = inject(Store);
  readonly #authService = inject(AuthService);
  readonly #oidcSecurityService = inject(OidcSecurityService);
  menu$?: Observable<MenuItem[]>;

  constructor() {
    console.log(environment);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)['env'] = undefined;

    // this.#authService.checkAuth().subscribe((isAuth) => {
    //   if (isAuth) {
    //     this.menu$ = this.store.select(selectUserMenu);
    //   }
    // });

    this.#oidcSecurityService.checkAuth().subscribe(({ isAuthenticated, accessToken }) => {
      if (isAuthenticated) {
        const savedToken = sessionStorage.getItem('access_token');

        if (savedToken !== accessToken) {
          sessionStorage.setItem('access_token', accessToken);
          this.store.dispatch(AccountActions.getProfile());
          this.store.dispatch(AccountActions.getMenu());
        }
        this.menu$ = this.store.select(selectUserMenu);
      } else {
        this.#authService.login();
      }
    });
    this.store.dispatch(AccountActions.getMenu());
  }
}
