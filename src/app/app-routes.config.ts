import { DASHBOARD_ROUTES } from '@features/dashboard/dashboard-routes.config';
import { GETSTIONE_ATTI_ROUTES } from '@features/gestione-atto/gestione-atti-routes.config';
import { RICERCA_ATTI_ROUTES } from '@features/ricerca-atti/ricerca-atti-routes.config';

import { Routes } from '@angular/router';

export const ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard-burv',
    pathMatch: 'full',
    // , canActivate: [
    // () => {
    //     const store = inject(Store);
    //     return store.select(selectUser).pipe(map((user) => {
    //         const inserzionisti_default_page = 'dashboard-inserzionisti';
    //         const burv_default_page = 'dashboard-burv';
    //         if (user.roles.includes('NEW_INSERZIONISTA')) {
    //             return new RedirectCommand([inserzionisti_default_page]);
    //         }
    //         else {
    //             return new RedirectCommand([burv_default_page]);
    //         }
    //     }))
    // }
    // ]
  },
  ...DASHBOARD_ROUTES,
  ...GETSTIONE_ATTI_ROUTES,
  ...RICERCA_ATTI_ROUTES,
  { path: 'login', loadComponent: () => import('@features/login/login.component') },
  { path: 'unauthorized', loadComponent: () => import('@components/core/unauthorized/unauthorized.component') },
  { path: '**', loadComponent: () => import('@components/core/not-found/not-found.component') },
];
