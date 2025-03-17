import { provideHttpClient, withFetch, withInterceptors, withInterceptorsFromDi } from "@angular/common/http";
import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import { provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig, withViewTransitions } from "@angular/router";
import { ROUTES } from "./app-routes.config";
import { provideAnimations } from "@angular/platform-browser/animations"; 
import { loaderInterceptor, authCustomInterceptor } from "@providers/interceptors";
import { BrowserModule } from "@angular/platform-browser";

export const appConfig: ApplicationConfig = {
    providers: [
        importProvidersFrom(BrowserModule),
        provideAnimations(),
        provideHttpClient(withFetch(), withInterceptors([authCustomInterceptor, loaderInterceptor])),
        provideRouter(ROUTES, withInMemoryScrolling(), withComponentInputBinding(), withViewTransitions(), withRouterConfig({onSameUrlNavigation: "reload"}))
    ]
};