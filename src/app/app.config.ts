import { provideHttpClient, withFetch, withInterceptors } from "@angular/common/http";
import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations"; 
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from "@angular/router";
import { provideStore } from "@ngrx/store";
import { provideEffects } from "@ngrx/effects";
import { provideStoreDevtools } from "@ngrx/store-devtools";

import { ROUTES } from "./app-routes.config";
import { loaderInterceptor, authCustomInterceptor, operationResultInterceptor } from "@providers/interceptors";

import * as store from './store';

export const appConfig: ApplicationConfig = {
    providers: [
        importProvidersFrom(BrowserModule),
        provideAnimations(),
        provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor, operationResultInterceptor])),
        provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({onSameUrlNavigation: "reload"})),
        provideStore(store.reducers),
        provideEffects([...store.effects]),
        provideStoreDevtools(store.devtoolsConfig)
    ]
};