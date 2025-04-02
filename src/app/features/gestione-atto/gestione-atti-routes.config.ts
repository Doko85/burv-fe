import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';

import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';

import { environment } from 'environments/environment';

const getTypesResolverFn: ResolveFn<ListItem[]> = () => {
  const httpService = inject(GestioneAttoHttpService);
  return httpService.getTypes();
};

export const GETSIONE_ATTI_ROUTES: Routes = [
  {
    path: 'ricerca-atti',
    loadComponent: () => import('../gestione-atto/ricerca-atti/ricerca-atti.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Ricerca Atti`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard],
  },
  {
    path: 'inserimento-atto',
    loadComponent: () => import('../gestione-atto/inserimento-atto/inserimento-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Inserimento Nuovo Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard],
    resolve: {
      types: getTypesResolverFn,
    },
  },
  {
    path: 'modifica-atto',
    loadComponent: () => import('../gestione-atto/modifica-atto/modifica-atto.component'),
    title: `${environment.app.title} - Gestione Inserzioni - Modifica Atto`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard],
    resolve: {
      types: getTypesResolverFn,
    },
  },
];
