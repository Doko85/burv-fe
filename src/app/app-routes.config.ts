import { inject } from '@angular/core';
import { RedirectCommand, Routes } from '@angular/router';
import { DASHBOARD_ROUTES } from '@features/dashboard/dashboard-routes.config';
import { GESTIONE_ATTI_ROUTES } from '@features/gestione-atto/gestione-atti-routes.config';
import { Store } from '@ngrx/store';
import { loggedGuard } from '@providers/guards/logged.guard';
import { selectUser } from '@store/selectors/account.selectors';
import { map } from 'rxjs';

export const ROUTES: Routes = [
    {
        path: '', redirectTo: 'dashboard-burv', pathMatch: 'full'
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
    ...GESTIONE_ATTI_ROUTES,
    { path: 'unauthorized', loadComponent: () => import('@components/core/unauthorized/unauthorized.component') },
    { path: '**', loadComponent: () => import('@components/core/not-found/not-found.component') }
];
