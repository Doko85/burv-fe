import { EmptyComponent } from '@components/layout/empty/empty.component';
import { DASHBOARD_ROUTES } from '@features/dashboard/dashboard-routes.config';
import { GESTIONE_ATTI_ROUTES } from '@features/gestione-atto/gestione-atti-routes.config';
import { RICERCA_ATTI_ROUTES } from '@features/ricerca-atti/ricerca-atti-routes.config';
import { Roles } from '@models/roles';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';
import { redirectBasedOnRoleGuard } from '@providers/guards/redirect-based-on-role.guard';

import { Routes } from '@angular/router';

import { environment } from 'environments/environment';

export const ROUTES: Routes = [
  {
    path: '',
    // redirectTo: 'dashboard-burv',
    pathMatch: 'full',
    component: EmptyComponent,
    canActivate: [redirectBasedOnRoleGuard],
  },
  ...DASHBOARD_ROUTES,
  ...GESTIONE_ATTI_ROUTES,
  ...RICERCA_ATTI_ROUTES,
  {
    path: 'bollettini-da-firmare',
    loadComponent: () => import('@features/firma/bollettini-da-firmare/bollettini-da-firmare.component'),
    title: `${environment.app.title} - Bollettini Da Firmare`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_FIRMA, Roles.NEW_AMMINISTRATORE_FIRMA] },
    canActivate: [authorizedRolesGuard],
  },
  { path: 'unauthorized', loadComponent: () => import('@components/core/unauthorized/unauthorized.component') },
  { path: '**', loadComponent: () => import('@components/core/not-found/not-found.component') },
];
