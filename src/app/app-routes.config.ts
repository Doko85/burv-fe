import { Routes } from '@angular/router';

// TODO: Add Guards sui ruoli e resolvers per il pre fetch dei dati da mostrare
export const ROUTES: Routes = [
    {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', loadComponent: () => import('@features/dashboard/dashboard/dashboard.component'), },
    {path: 'gestione-inserzioni', loadComponent: () => import('@features/dashboard/gestione-inserzioni/gestione-inserzioni.component')},
    {path: 'gestione-bollettini', loadComponent: () => import('@features/dashboard/gestione-bollettini/gestione-bollettini.component')},
    {path: 'unauthorized', loadComponent: () => import('@components/core/unauthorized/unauthorized.component')},
    {path: '**', loadComponent: () => import('@components/core/not-found/not-found.component')}
];
