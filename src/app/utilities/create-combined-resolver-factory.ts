import { inject, Injector, runInInjectionContext } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, RouterStateSnapshot } from '@angular/router';

import { from, Observable, of, switchMap, throwError } from 'rxjs';

export function combineResolversFactory<T, R>(
  firstResolver: ResolveFn<T>,
  processor: (firstData: T, route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => Observable<R>,
): ResolveFn<Observable<R>> {
  return (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const injector = inject(Injector);

    return runInInjectionContext(injector, () => {
      const result = firstResolver(route, state);

      if (result instanceof RedirectCommand) {
        return throwError(() => new Error('Redirect command received from first resolver'));
      }

      const safeResult = result as Observable<T> | Promise<T> | T;

      // Normalizza tutto come Observable
      const normalized$ = safeResult instanceof Observable ? safeResult : safeResult instanceof Promise ? from(safeResult) : of(safeResult);

      return normalized$.pipe(switchMap((firstData: T) => processor(firstData, route, state)));
    });
  };
  //   return (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  //     return defer(() => {
  //       const injector = route

  //       return runInInjectionContext(injector, () => {
  //         const result = firstResolver(route, state);

  //         // Se è un RedirectCommand, lo rilancia
  //         if (result instanceof RedirectCommand) {
  //           throw result;
  //         }

  //         const safeResult = result as Observable<T> | Promise<T> | T;

  //         // Normalizza tutto come Observable
  //         const normalized$ = safeResult instanceof Observable
  //           ? safeResult
  //           : safeResult instanceof Promise
  //             ? from(safeResult)
  //             : of(safeResult);

  //         return normalized$.pipe(
  //           switchMap((firstData: T) => processor(firstData, route, state))
  //         );
  //       })
  //     });
  //   };
}
