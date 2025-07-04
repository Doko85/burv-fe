import * as gestioneAttoState from '@features/gestione-atto/store';
import { authConfig } from '@configs/auth.config';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import Aura from '@primeng/themes/aura';
import { authCustomInterceptor, loaderInterceptor, operationResultInterceptor, roleInterceptor } from '@providers/interceptors';

import { DatePipe, registerLocaleData } from '@angular/common';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import localeIt from '@angular/common/locales/it';
import { ApplicationConfig, importProvidersFrom, LOCALE_ID } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';

import { provideAuth } from 'angular-auth-oidc-client';
import { providePrimeNG } from 'primeng/config';
import { DialogService } from 'primeng/dynamicdialog';

import * as store from './store';
import { ROUTES } from './app-routes.config';

registerLocaleData(localeIt);

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(BrowserModule),
    provideAnimationsAsync(),
    provideAuth(authConfig),
    provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor, operationResultInterceptor, roleInterceptor])),
    provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({ onSameUrlNavigation: 'reload' })),
    provideStore(store.reducers, { metaReducers: store.metaReducers }),
    provideState(gestioneAttoState.feature),
    provideEffects([...store.effects, ...gestioneAttoState.effects]),
    provideStoreDevtools(store.devtoolsConfig),
    providePrimeNG({ theme: { preset: Aura } }),
    { provide: LOCALE_ID, useValue: 'it-IT' },
    DatePipe,
    DialogService,
  ],
};
