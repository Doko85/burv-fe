import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';

import { inject, Injectable } from '@angular/core';

import { map, switchMap } from 'rxjs';

import { GestioneAttoActions } from './gestione-atto.actions';

@Injectable()
export class GestioneAttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(GestioneAttoHttpService);

  types$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTypes),
      switchMap(() => this.#httpService.getTypes().pipe(map((types) => GestioneAttoActions.getTypesSuccess({ types })))),
    );
  });

  materia$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getMateria),
      switchMap(() => this.#httpService.getMateria().pipe(map((materia) => GestioneAttoActions.getMateriaSuccess({ materia })))),
    );
  });

  attoIntegrale$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getAttoIntegrale),
      switchMap(() => this.#httpService.getAttoIntegrale().pipe(map((atto_integrale) => GestioneAttoActions.getAttoIntegraleSuccess({ atto_integrale })))),
    );
  });

  sottoscrivente$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getSottoscrivente),
      switchMap(() => this.#httpService.getSottoscrivente().pipe(map((sottoscrivente) => GestioneAttoActions.getSottoscriventeSuccess({ sottoscrivente })))),
    );
  });
}
