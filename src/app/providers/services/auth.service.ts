import { Store } from '@ngrx/store';
import { AccountActions } from '@store/actions/account.actions';

import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly REDIRECT_KEY = 'post_login_redirect';
  private readonly TOKEN_KEY = 'access_token';

  readonly #route = inject(Router);
  readonly #store = inject(Store);
  readonly #oidcSecurityService = inject(OidcSecurityService);

  checkAuth(): Observable<boolean> {
    return this.#oidcSecurityService.checkAuth().pipe(
      map(({ isAuthenticated, accessToken }) => {
        if (isAuthenticated) {
          const savedToken = sessionStorage.getItem(this.TOKEN_KEY);

          if (savedToken !== accessToken) {
            sessionStorage.setItem(this.TOKEN_KEY, accessToken);
            this.#store.dispatch(AccountActions.getProfile());
            this.#store.dispatch(AccountActions.getMenu());
          }

          return true;
        } else {
          this.login();
          return false;
        }
      }),
    );
  }

  login(): void {
    const currentPath = window.location.pathname;
    if (currentPath !== '/login') {
      sessionStorage.setItem(this.REDIRECT_KEY, currentPath);
    } else {
      sessionStorage.removeItem(this.REDIRECT_KEY);
    }

    this.#oidcSecurityService.authorize();
  }

  handlePostLoginRedirect(): void {
    const target = sessionStorage.getItem(this.REDIRECT_KEY);
    sessionStorage.removeItem(this.REDIRECT_KEY);

    if (target) {
      this.#route.navigateByUrl(target);
    } else {
      this.#route.navigateByUrl('/');
    }
  }

  logout(): void {
    sessionStorage.clear();
    this.#store.dispatch(AccountActions.logout());
    this.#oidcSecurityService.logoff();
    this.#oidcSecurityService.logoffAndRevokeTokens();
    // window.location.href = '/';
  }
}
