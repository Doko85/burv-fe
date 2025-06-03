import { Roles } from '@models/roles';
import { DashboardData, DashboardDataItem } from '@models/types/dashboard-data.type';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';
import { dashboardDataResolver, dashboardMainDataResolver } from '@providers/resolvers/dashboard-data.resolver';

import { Routes } from '@angular/router';

import { AutoLoginPartialRoutesGuard } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';

import { DASHBOARD_CONFIG } from './configs/dashboard.config';

// import { authGuard } from '@providers/guards/auth.guard';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: 'dashboard-burv',
    loadComponent: () => import('./components/dashboard-burv/dashboard-burv.component'),
    title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { firstLevelKey: null, secondLevelKey: null }, // Default filter for the dashboard
    },
    canActivate: [authorizedRolesGuard],
    resolve: {
      data: dashboardMainDataResolver,
      // (): DashboardData => DASHBOARD_CONFIG['dashboard_burv'],
    },
  },
  {
    path: 'dashboard-inserzionisti',
    loadComponent: () => import('./components/dashboard-inserzionisti/dashboard-inserzionisti.component'),
    title: `${environment.app.title} - Gestione Inserzioni per Inserzionisti`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard],
    resolve: {
      data: (): DashboardData => DASHBOARD_CONFIG['dashboard_inserzionisti'],
    },
  },
  {
    path: 'atti-validati',
    loadComponent: () => import('./components/atti-validati/atti-validati.component'),
    title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Validati`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { firstLevelKey: 2, secondLevelKey: null, key: 'VALIDATI' },
    },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: dashboardDataResolver,
      // (): DashboardDataItem | undefined => DASHBOARD_CONFIG['dashboard_burv'].inserzioni?.find((i) => i.key === 'VALIDATI'),
    },
  },
  {
    path: 'atti-non-validati',
    loadComponent: () => import('./components/atti-non-validati/atti-non-validati.component'),
    title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Non Validati`,
    data: {
      authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA],
      filter: { firstLevelKey: 1, secondLevelKey: null, key: 'NON_VALIDATI' },
    },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: dashboardDataResolver,
      // (): DashboardDataItem | undefined => DASHBOARD_CONFIG['dashboard_burv'].inserzioni?.find((i) => i.key === 'NON_VALIDATI'),
    },
  },
  {
    path: 'gestione-inserzioni',
    loadComponent: () => import('./components/gestione-inserzioni/gestione-inserzioni.component'),
    title: `${environment.app.title} - Gestione Inserzioni`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: (): DashboardDataItem[] => DASHBOARD_CONFIG['dashboard_burv'].inserzioni || [],
    },
  },
  {
    path: 'gestione-bollettini',
    loadComponent: () => import('./components/gestione-bollettini/gestione-bollettini.component'),
    title: `${environment.app.title} - Gestione Bollettini`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
    resolve: {
      data: (): DashboardDataItem[] => DASHBOARD_CONFIG['dashboard_burv'].bollettini || [],
    },
  },
];
