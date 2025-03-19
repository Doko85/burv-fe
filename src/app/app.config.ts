import { provideHttpClient, withFetch, withInterceptors } from "@angular/common/http";
import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { provideAnimations } from "@angular/platform-browser/animations"; 
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from "@angular/router";

import { ROUTES } from "./app-routes.config";
import { loaderInterceptor, authCustomInterceptor } from "@providers/interceptors";

export const appConfig: ApplicationConfig = {
    providers: [
        importProvidersFrom(BrowserModule),
        provideAnimations(),
        provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor])),
        provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({onSameUrlNavigation: "reload"}))
    ]
};