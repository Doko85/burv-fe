import { Roles } from '@models/roles';
import { Store } from '@ngrx/store';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';
import { dashboardBollettiniResolver, dashboardDataResolver, dashboardInserzioniResolver } from '@providers/resolvers/dashboard-data.resolver';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectBollettino } from '@store/selectors/bollettino.selector';

import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Routes } from '@angular/router';

import { AutoLoginPartialRoutesGuard } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';
import { filter } from 'rxjs';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: 'dashboard-burv',
    loadComponent: () => import('./components/dashboard-burv/dashboard-burv.component'),
    title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { inserzioni: { firstLevelKey: null, secondLevelKey: null }, bollettini: {} },
      breadcrumb: 'Dashboard',
    },
    canActivate: [authorizedRolesGuard],
    resolve: {
      inserzioni: dashboardInserzioniResolver,
      bollettini: dashboardBollettiniResolver,
    },
  },
  {
    path: 'dashboard-inserzionisti',
    loadComponent: () => import('./components/dashboard-inserzionisti/dashboard-inserzionisti.component'),
    title: `${environment.app.title} - Gestione Inserzioni per Inserzionisti`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_INSERZIONISTA],
      filter: { inserzioni: { firstLevelKey: null, secondLevelKey: null }, bollettini: {} },
    },
    canActivate: [authorizedRolesGuard],
    resolve: {
      inserzioni: dashboardInserzioniResolver,
    },
  },
  {
    path: 'atti-validati',
    loadComponent: () => import('./components/atti-validati/atti-validati.component'),
    title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Validati`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { firstLevelKey: 2, secondLevelKey: null, key: 'VALIDATI' },
      breadcrumb: 'Validati',
    },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: dashboardDataResolver,
    },
    children: [
      {
        path: 'atti-parte-I-II',
        loadComponent: () => import('./components/atti-validati-12/atti-validati-12.component'),
        title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Validati - Parte I e II`,
        data: {
          authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
          filter: { firstLevelKey: 2, secondLevelKey: 1, key: 'VALIDATI' },
          breadcrumb: 'parte I e II',
        },
        canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
        resolve: {
          data: dashboardDataResolver,
        },
      },
      {
        path: 'atti-parte-III-IV',
        loadComponent: () => import('./components/atti-validati-34/atti-validati-34.component'),
        title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Validati - Parte III e IV`,
        data: {
          authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
          filter: { firstLevelKey: 2, secondLevelKey: 2, key: 'VALIDATI' },
        },
        canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
        resolve: {
          data: dashboardDataResolver,
        },
      },
    ],
  },
  {
    path: 'atti-non-validati',
    loadComponent: () => import('./components/atti-non-validati/atti-non-validati.component'),
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { firstLevelKey: 1, secondLevelKey: null, key: 'NON_VALIDATI' },
      breadcrumb: 'Non validati',
    },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: dashboardDataResolver,
    },
    children: [
      {
        path: 'atti-parte-I-II',
        loadComponent: () => import('./components/atti-non-validati-12/atti-non-validati-12.component'),
        title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti non Validati - Parte I e II`,
        data: {
          authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
          filter: { firstLevelKey: 1, secondLevelKey: 1, key: 'NON_VALIDATI' },
          breadcrumb: 'atti-parte-I-II',
        },
        canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
        resolve: {
          data: dashboardDataResolver,
        },
      },
      {
        path: 'atti-parte-III-IV',
        loadComponent: () => import('./components/atti-non-validati-34/atti-non-validati-34.component'),
        title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti non Validati - Parte III e IV`,
        data: {
          authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
          filter: { firstLevelKey: 1, secondLevelKey: 2, key: 'NON_VALIDATI' },
          breadcrumb: 'atti-parte-III-IV',
        },
        canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
        resolve: {
          data: dashboardDataResolver,
        },
      },
    ],
  },
  {
    path: 'gestione-inserzioni',
    loadComponent: () => import('./components/gestione-inserzioni/gestione-inserzioni.component'),
    title: `${environment.app.title} - Gestione Inserzioni`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA],
      filter: { inserzioni: { firstLevelKey: null, secondLevelKey: null } },
    },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      inserzioni: dashboardInserzioniResolver,
    },
  },
  {
    path: 'gestione-bollettini',
    loadComponent: () => import('./components/gestione-bollettini/gestione-bollettini.component'),
    title: `${environment.app.title} - Gestione Bollettini`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA], filter: { bollettini: {} } },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      bollettini: dashboardBollettiniResolver,
    },
  },
  {
    path: 'Bollettino/Composizione',
    loadComponent: () => import('../bollettino/creazione-bollettino/creazione-bollettino.component'),
    title: `${environment.app.title} - Creazione Bollettino`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA], filter: { firstLevelKey: null, secondLevelKey: null } },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'Bollettino/Composizione/:id',
    loadComponent: () => import('../bollettino/creazione-bollettino/creazione-bollettino.component'),
    title: `${environment.app.title} - Modifica Bollettino`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA], filter: { firstLevelKey: null, secondLevelKey: null } },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      bollettino: (route: ActivatedRouteSnapshot) => {
        const store = inject(Store);
        const id = Number(route.paramMap.get('id'));
        store.dispatch(BollettinoActions.getBollettinoDetails({ id }));
        return store.select(selectBollettino).pipe(filter((bollettino) => !!bollettino));
      },
    },
  },
  {
    path: 'cerca-bollettino',
    loadComponent: () => import('../ricerca-bollettini/ricerca-bollettini.component'),
    title: `${environment.app.title} - Ricerca Bollettini`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA], filter: { firstLevelKey: null, secondLevelKey: null } },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
];
