import { LoaderComponent } from '@components/core/loader/loader.component';
import { NotifComponent } from '@components/core/notif/notif.component';
import { BreadcrumbComponent } from '@components/layout/breadcrumb/breadcrumb.component';
import { HeaderComponent } from '@components/layout/header/header.component';
import { MenuComponent } from '@components/layout/menu/menu.component';
import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { Store } from '@ngrx/store';
import { AutosaveAttiService } from '@providers/services/hubs/autosave-atti.service';
import { AccountActions } from '@store/actions/account.actions';
import { selectUserMenu } from '@store/selectors/account.selectors';

import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';

import { AuthStateResult, EventTypes, OidcSecurityService, PublicEventsService } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { filter, Observable, switchMap } from 'rxjs';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type WindowEnv = Window & typeof globalThis & { env: unknown };

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [AsyncPipe, RouterOutlet, HeaderComponent, MenuComponent, LoaderComponent, NotifComponent, BreadcrumbComponent],
  providers: [AutosaveAttiService, OidcSecurityService],
})
export class AppComponent {
  readonly #oidcSecurityService = inject(OidcSecurityService);
  readonly #eventsService = inject(PublicEventsService);
  readonly #store = inject(Store);
  menu$?: Observable<MenuItem[]>;

  connection: Promise<void> | undefined;

  useBreadcrumbEnabled = environment.app.breadcrumbEnabled;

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

    this.#eventsService
      .registerForEvents()
      .pipe(
        filter((notification) => notification.type === EventTypes.NewAuthenticationResult),
        filter((notification) => (notification.value as AuthStateResult)?.isAuthenticated),
        switchMap(() => this.#oidcSecurityService.getAccessToken()),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (accessToken: string) => {
          sessionStorage.setItem('access_token', accessToken);
        },
      });
  }

  handleConnectionToHubs(): void {
    // this.#store.dispatch(AccountActions.getMenu());
    //   this.connection.then(() => {
    //     timer(0, environment.hubs.gestione_atti_autosave_interval)
    //       .pipe(takeUntilDestroyed(this.#destroyRef))
    //       .subscribe({
    //         next: (value: number) => {
    //           if (value > 10) {
    //             this.#autoSaveService.stopConnection();
    //           } else {
    //             this.#autoSaveService.sendMessage(`autosave #${value}`);
    //           }
    //         },
    //       });
    //   });
  }
}
