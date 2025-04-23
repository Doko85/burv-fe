import * as gestioneAttoState from '@features/gestione-atto/store';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authCustomInterceptor, loaderInterceptor, operationResultInterceptor, roleInterceptor } from '@providers/interceptors';

import { DatePipe, registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import { ApplicationConfig, importProvidersFrom, LOCALE_ID } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';

import { localStorageSync } from 'ngrx-store-localstorage';

import * as store from './store';
import { ROUTES } from './app-routes.config';

registerLocaleData(localeIt);

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(BrowserModule),
    provideAnimations(),
    provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor, operationResultInterceptor, roleInterceptor])),
    provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({ onSameUrlNavigation: 'reload' })),
    provideStore(store.reducers, {
      metaReducers: [
        localStorageSync({
          keys: [
            {
              account: ['selectedRole'],
            },
          ],
          storage: window.sessionStorage,
          rehydrate: true,
        }),
      ],
    }),
    provideState(gestioneAttoState.feature),
    provideEffects([...store.effects, ...gestioneAttoState.effects]),
    provideStoreDevtools(store.devtoolsConfig),
    { provide: LOCALE_ID, useValue: 'it-IT' },
    DatePipe,
  ],
};
