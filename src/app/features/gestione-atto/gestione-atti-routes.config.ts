import { Roles } from '@models/roles';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';

import { Routes } from '@angular/router';

import { AutoLoginPartialRoutesGuard } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';

export const GETSTIONE_ATTI_ROUTES: Routes = [
  {
    path: 'inserimento-atto',
    loadComponent: () => import('../gestione-atto/inserimento-atto/inserimento-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Inserimento Nuovo Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'modifica-atto',
    loadComponent: () => import('../gestione-atto/modifica-atto/modifica-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Modifica Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
];
