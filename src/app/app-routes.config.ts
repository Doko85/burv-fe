import { Routes } from '@angular/router';
import { dashboardDataReolver } from '@providers/resolvers/dashboard-data.resolver';

// TODO: Add Guards sui ruoli e resolvers per il pre fetch dei dati da mostrare
export const ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('@features/dashboard/dashboard/dashboard.component'),
    data: { mode: 1 },
    resolve: { data: dashboardDataReolver },
  },
  {
    path: 'gestione-inserzioni',
    loadComponent: () => import('@features/dashboard/gestione-inserzioni/gestione-inserzioni.component'),
    data: { mode: 2 },
    resolve: { data: dashboardDataReolver },
  },
  {
    path: 'gestione-bollettini',
    loadComponent: () => import('@features/dashboard/gestione-bollettini/gestione-bollettini.component'),
    data: { mode: 3 },
    resolve: { data: dashboardDataReolver },
  },
  { path: 'unauthorized', loadComponent: () => import('@components/core/unauthorized/unauthorized.component') },
  { path: '**', loadComponent: () => import('@components/core/not-found/not-found.component') },
];
