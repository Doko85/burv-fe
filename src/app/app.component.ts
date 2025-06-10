import { LoaderComponent } from '@components/core/loader/loader.component';
import { NotifComponent } from '@components/core/notif/notif.component';
import { HeaderComponent } from '@components/layout/header/header.component';
import { MenuComponent } from '@components/layout/menu/menu.component';
import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Store } from '@ngrx/store';
import { AutosaveAttiService } from '@providers/services/hubs/autosave-atti.service';
import { AccountActions } from '@store/actions/account.actions';
import { selectUserMenu } from '@store/selectors/account.selectors';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';

import { OidcSecurityService } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { Observable, timer } from 'rxjs';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type WindowEnv = Window & typeof globalThis & { env: unknown };

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [AsyncPipe, RouterOutlet, HeaderComponent, MenuComponent, LoaderComponent, NotifComponent],
  providers: [AutosaveAttiService, OidcSecurityService],
})
export class AppComponent implements OnInit {
  title = 'EOS_880Burv_FE';

  readonly #autoSaveService = inject(AutosaveAttiService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #oidcSecurityService = inject(OidcSecurityService);
  readonly #store = inject(Store);
  menu$?: Observable<MenuItem[]>;

  connection;

  constructor() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)['env'] = undefined;

    this.menu$ = this.#store.select(selectUserMenu);
    this.#oidcSecurityService
      .checkAuth()
      .pipe(takeUntilDestroyed())
      .subscribe(({ isAuthenticated, accessToken }) => {
        if (isAuthenticated) {
          sessionStorage.setItem('access_token', accessToken);
          this.#store.dispatch(AccountActions.getProfile());
        } else {
          this.#oidcSecurityService.authorize();
        }
      });
    this.#store.dispatch(AccountActions.getMenu());
    this.menu$ = this.#store.select(selectUserMenu);
    this.connection = this.#autoSaveService.startConnection();
  }

  ngOnInit(): void {
    this.connection.then(() => {
      timer(0, environment.hubs.gestione_atti_autosave_interval)
        .pipe(takeUntilDestroyed(this.#destroyRef))
        .subscribe({
          next: (value: number) => {
            if (value > 10) {
              this.#autoSaveService.stopConnection();
            } else {
              this.#autoSaveService.sendMessage(`autosave #${value}`);
            }
          },
        });
    });
  }
}
