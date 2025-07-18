import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { authGuard } from '@providers/guards/auth.guard';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';

import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';

import { environment } from 'environments/environment';
import { of, switchMap, take } from 'rxjs';

import { AttoDetail } from './models/atto-detail.type';
import { selectTypes } from './store';
import { GestioneAttoActions } from './store/gestione-atto.actions';

// import { AutoLoginPartialRoutesGuard } from 'angular-auth-oidc-client';

const getTypesResolverFn: ResolveFn<ListItem[]> = () => {
  const store = inject(Store);
  const actions$ = inject(Actions);

  store.dispatch(GestioneAttoActions.getTypes());

  return store.select(selectTypes).pipe(
    take(1),
    switchMap((types) => {
      if (types?.length) {
        return of(types);
      }

      store.dispatch(GestioneAttoActions.getTypes());

      return actions$.pipe(
        ofType(GestioneAttoActions.getTypesSuccess),
        switchMap(() => store.select(selectTypes).pipe(take(1))),
      );
    }),
  );
};

export const getAttoByIdResolverFn: ResolveFn<AttoDetail> = (route: ActivatedRouteSnapshot) => {
  const httpService = inject(GestioneAttoHttpService);
  const id = route.paramMap.get('id');

  if (!id) {
    throw new Error('ID atto mancante nella route');
  }

  return httpService.getAttoDetail(+id); // o .getAttoById(id) se è stringa
};

export const GESTIONE_ATTI_ROUTES: Routes = [
  {
    path: 'inserimento-atto',
    loadComponent: () => import('../gestione-atto/inserimento-atto/inserimento-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Inserimento Nuovo Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, authGuard],
    resolve: {
      types: getTypesResolverFn,
    },
  },
  {
    path: 'modifica-atto/:id',
    loadComponent: () => import('../gestione-atto/inserimento-atto/inserimento-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Modifica Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, authGuard],
    resolve: {
      types: getTypesResolverFn,
      attoDetail: getAttoByIdResolverFn,
    },
  },
  {
    path: 'modifica-atto',
    loadComponent: () => import('../gestione-atto/modifica-atto/modifica-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Modifica Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, authGuard],
    resolve: {
      types: getTypesResolverFn,
    },
  },
];
