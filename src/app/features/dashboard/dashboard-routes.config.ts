import { Routes } from "@angular/router";
import { environment } from "environments/environment";
import { Roles } from "@models/roles";
import { authorizedRolesGuard } from "@providers/guards/authorized-roles.guard";
import { DASHBOARD_CONFIG } from "./configs/dashboard.config";
import { DashboardData, DashboardDataItem } from "@models/types/dashboard-data.type";

export const DASHBOARD_ROUTES: Routes = [
	{
		path: 'dashboard-burv',
		loadComponent: () => import('./components/dashboard-burv/dashboard-burv.component'),
		title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA] },
		canActivate: [authorizedRolesGuard],
		resolve: {
			data: (): DashboardData => DASHBOARD_CONFIG['dashboard_burv']
		}
	},
	{
		path: 'dashboard-inserzionisti',
		loadComponent: () => import('./components/dashboard-inserzionisti/dashboard-inserzionisti.component'),
		title: `${environment.app.title} - Gestione Inserzioni per Inserzionisti`,
		data: { authorizedRoles: [Roles.NEW_INSERZIONISTA] },
		canActivate: [authorizedRolesGuard],
		resolve: {
			data: (): DashboardData => DASHBOARD_CONFIG['dashboard_inserzionisti']
		}
	},
	{
		path: 'atti-validati',
		loadComponent: () => import('./components/atti-validati/atti-validati.component'),
		title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Validati`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA] },
		canActivate: [authorizedRolesGuard],
		resolve: {
			data: (): DashboardDataItem | undefined => DASHBOARD_CONFIG['dashboard_burv'].inserzioni?.find(i => i.key === 'VALIDATI')
		}
	},
	{
		path: 'atti-non-validati',
		loadComponent: () => import('./components/atti-non-validati/atti-non-validati.component'),
		title: `${environment.app.title} - Gestione Inserzioni Ufficio BURV - Atti Non Validati`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA] },
		canActivate: [authorizedRolesGuard],
		resolve: {
			data: (): DashboardDataItem | undefined => DASHBOARD_CONFIG['dashboard_burv'].inserzioni?.find(i => i.key === 'NON_VALIDATI')
		}
	},
	{
		path: 'ricerca-atti',
		loadComponent: () => import('./components/ricerca-atti/ricerca-atti.component'),
		title: `${environment.app.title} - Gestione Inserzioni - Ricerca Atti`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
		canActivate: [authorizedRolesGuard]
	},
	{
		path: 'inserimento-atto',
		loadComponent: () => import('./components/inserimento-atto/inserimento-atto.component'),
		title: `${environment.app.title} - Gestione Inserzioni - Inserimento Nuovo Atto`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
		canActivate: [authorizedRolesGuard]
	},
	{
		path: 'modifica-atto',
		loadComponent: () => import('./components/modifica-atto/modifica-atto.component'),
		title: `${environment.app.title} - Gestione Inserzioni - Modifica Atto`,
		data: { authorizedRoles: [Roles.NEW_AMMINISTRATORE, Roles.NEW_SUPER_USER, Roles.NEW_FIRMA, Roles.NEW_INSERZIONISTA] },
		canActivate: [authorizedRolesGuard]
	},
];