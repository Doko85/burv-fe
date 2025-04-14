import { LoaderComponent } from '@components/core/loader/loader.component';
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

import { environment } from 'environments/environment';
import { Observable, timer } from 'rxjs';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type WindowEnv = Window & typeof globalThis & { env: unknown };

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [AsyncPipe, RouterOutlet, HeaderComponent, MenuComponent, LoaderComponent],
  providers: [AutosaveAttiService],
})
export class AppComponent implements OnInit {
  title = 'EOS_880Burv_FE';
  menu$: Observable<MenuItem[]>;

  readonly #autoSaveService = inject(AutosaveAttiService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #store = inject(Store);

  connection;

  constructor() {
    console.log(environment);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any)['env'] = undefined;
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
