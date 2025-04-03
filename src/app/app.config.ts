import * as gestioneAttoState from '@features/gestione-atto/store';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authCustomInterceptor, loaderInterceptor } from '@providers/interceptors';

import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';

import * as store from './store';
import { ROUTES } from './app-routes.config';

export const appConfig: ApplicationConfig = {
 providers: [
  importProvidersFrom(BrowserModule),
  provideAnimations(),
  provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor])),
  provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({ onSameUrlNavigation: 'reload' })),
  provideStore(store.reducers),
  provideState(gestioneAttoState.feature),
  provideEffects([...store.effects, ...gestioneAttoState.effects]),
  provideStoreDevtools(store.devtoolsConfig),
 ],
};
