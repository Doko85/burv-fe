import { Roles } from '@models/roles';
import { authorizedRolesGuard } from '@providers/guards/authorized-roles.guard';

import { Routes } from '@angular/router';

import { AutoLoginPartialRoutesGuard } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';

export const RICERCA_ATTI_ROUTES: Routes = [
  {
    path: 'cerca-atto',
    loadComponent: () => import('@features/ricerca-atti/cerca-atti/cerca-atti.component'),
    title: `${environment.app.title} - Ricerca Atti`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  // ATTI DA VALIDARE PARTE I E II
  {
    path: 'non-validati-I-II/atti-in-bozza',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-bozza/nv12-bozza.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/dgr-da-validare',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-dgr-validare/nv12-dgr-validare.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/dpgr-opgr-143',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-dpgr-opgr-143/nv12-dpgr-opgr-143.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/ddr-odr-integrali-143',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-ddr-odr-int-143/nv12-ddr-odr-int-143.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/ddr-odr-integrali-da-validare',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-ddr-odr-int-validare/nv12-ddr-odr-int-validare.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/ddr-odr-in-solo-oggetto-da-validare',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-ddr-odr-ogg-validare/nv12-ddr-odr-ogg-validare.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/dpgr-opgr-143-solo-oggetto-da-validare',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-dpgr-opgr-143-ogg-validare/nv12-dpgr-opgr-143-ogg-validare.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-I-II/vedi-tutti',
    loadComponent: () => import('@features/ricerca-atti/non-validati-I-II/nv12-vedi-tutti/nv12-vedi-tutti.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  // ATTI DA VALIDARE PARTE III  E IV
  {
    path: 'non-validati-III-IV/atti-in-bozza',
    loadComponent: () => import('@features/ricerca-atti/non-validati-III-IV/nv34-bozza/nv34-bozza.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA, Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-III-IV/atti-da-validare-parte-3',
    loadComponent: () => import('@features/ricerca-atti/non-validati-III-IV/nv34-validare-p3/nv34-validare-p3.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-III-IV/atti-da-validare-parte-4',
    loadComponent: () => import('@features/ricerca-atti/non-validati-III-IV/nv34-validare-p4/nv34-validare-p4.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-III-IV/avvisi-del-presidente-da-validare',
    loadComponent: () => import('@features/ricerca-atti/non-validati-III-IV/nv34-avv-pres-validare/nv34-avv-pres-validare.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'non-validati-III-IV/vedi-tutti',
    loadComponent: () => import('@features/ricerca-atti/non-validati-III-IV/nv34-vedi-tutti/nv34-vedi-tutti.component'),
    title: `${environment.app.title} - Ricerca Atti - Non Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  // ATTI VALIDATI PARTE I E II
  {
    path: 'validati-I-II/validati',
    loadComponent: () => import('@features/ricerca-atti/validati-I-II/v12-validati/v12-validati.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'validati-I-II/associati',
    loadComponent: () => import('@features/ricerca-atti/validati-I-II/v12-associati/v12-associati.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'validati-I-II/vedi-tutti',
    loadComponent: () => import('@features/ricerca-atti/validati-I-II/v12-vedi-tutti/v12-vedi-tutti.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte I e II`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  // ATTI VALIDATI PARTE III E IV
  {
    path: 'validati-III-IV/validati',
    loadComponent: () => import('@features/ricerca-atti/validati-III-IV/v34-validati/v34-validati.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'validati-III-IV/associati',
    loadComponent: () => import('@features/ricerca-atti/validati-III-IV/v34-associati/v34-associati.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'validati-III-IV/vedi-tutti',
    loadComponent: () => import('@features/ricerca-atti/validati-III-IV/v34-vedi-tutti/v34-vedi-tutti.component'),
    title: `${environment.app.title} - Ricerca Atti - Validati Parte III e IV`,
    data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPERUSER, Roles.NEW_AMM_FIRMA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  // INSERZIONISTA
  {
    path: 'inserzionista-inviati',
    loadComponent: () => import('@features/ricerca-atti/inserzionista-inviati/inserzionista-inviati.component'),
    title: `${environment.app.title} - Ricerca Atti - Inviati`,
    data: { authorizedRoles: [Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'inserzionista-rifiutati',
    loadComponent: () => import('@features/ricerca-atti/inserzionista-rifiutati/inserzionista-rifiutati.component'),
    title: `${environment.app.title} - Ricerca Atti - Rifiutati`,
    data: { authorizedRoles: [Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
  {
    path: 'inserzionista-cerca-atti',
    loadComponent: () => import('@features/ricerca-atti/inserzionista-vedi-tutti/inserzionista-vedi-tutti.component'),
    title: `${environment.app.title} - Ricerca Atti - Cerca Atti`,
    data: { authorizedRoles: [Roles.NEW_INSERZIONISTA] },
    canActivate: [authorizedRolesGuard, AutoLoginPartialRoutesGuard],
  },
];
