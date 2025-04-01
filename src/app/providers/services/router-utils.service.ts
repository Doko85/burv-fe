import { inject, Injectable } from '@angular/core';
import {
  ActivatedRoute,
  ActivationEnd,
  ActivationStart,
  ChildActivationEnd,
  ChildActivationStart,
  NavigationExtras,
  RouteConfigLoadEnd,
  RouteConfigLoadStart,
  Router,
  RouterEvent,
  Scroll,
} from '@angular/router';

import { Observable } from 'rxjs';

import { SessionService } from './session.service';

@Injectable({
  providedIn: 'root',
})
export class RouterUtilsService {
  readonly router = inject(Router);
  readonly sessionService = inject(SessionService);

  getCurrentUrl(includeFirstSlash = false): string {
    if (includeFirstSlash) {
      return this.router.url;
    }
    return this.router.url.indexOf('/') == 0 ? this.router.url.substring(1) : this.router.url;
  }

  getRouteParam(param: string): unknown {
    return this.getActivatedRoute().snapshot.params[param];
  }

  createUrl(commands: unknown[], extras?: NavigationExtras): string {
    return this.router.createUrlTree(commands, extras).toString();
  }

  navigate(commands: unknown[], extras?: NavigationExtras) {
    this.router.navigate(commands, extras);
  }

  relativeNavigate(url: string) {
    if (!url.startsWith('/')) {
      url = '/' + url;
    }
    this.router.navigate([url], { relativeTo: this.getActivatedRoute() });
  }

  getActivatedRoute(): ActivatedRoute {
    let route = this.router.routerState.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    return route;
  }

  getRouteRoot(url: string) {
    return url.split('/:')[0];
  }

  getRouterEvents(): Observable<
    RouterEvent | RouteConfigLoadStart | RouteConfigLoadEnd | ChildActivationStart | ChildActivationEnd | ActivationStart | ActivationEnd | Scroll
  > {
    return this.router.events;
  }
}
