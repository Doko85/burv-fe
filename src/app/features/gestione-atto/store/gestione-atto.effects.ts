import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';
import { NotifService } from '@providers/services/notif.service';

import { inject, Injectable } from '@angular/core';

import { map, switchMap } from 'rxjs';

import { GestioneAttoActions } from './gestione-atto.actions';

@Injectable()
export class GestioneAttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(GestioneAttoHttpService);
  readonly #notifService = inject(NotifService);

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

  tipoConcorso$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTipoConcorso),
      switchMap(() => this.#httpService.getTipoConcorso().pipe(map((tipo_concorso) => GestioneAttoActions.getTipoConcorsoSuccess({ tipo_concorso })))),
    );
  });

  codiceFatturazione$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getCodiceFatturazione),
      switchMap(() =>
        this.#httpService.getCodiceFatturazione().pipe(map((codice_fatturazione) => GestioneAttoActions.getCodiceFatturazioneSuccess({ codice_fatturazione }))),
      ),
    );
  });

  tipoPagamento$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTipoPagamento),
      switchMap(() => this.#httpService.getTipoConcorso().pipe(map((tipo_pagamento) => GestioneAttoActions.getTipoPagamentoSuccess({ tipo_pagamento })))),
    );
  });

  estrattoConcorso$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getEstrattoConcorso),
      switchMap(() =>
        this.#httpService.getTipoConcorso().pipe(map((estratto_concorso) => GestioneAttoActions.getEstrattoConcorsoSuccess({ estratto_concorso }))),
      ),
    );
  });

  formule$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getFormule),
      switchMap((request) => this.#httpService.getFormule(request.tipoAtto).pipe(map((formule) => GestioneAttoActions.getFormuleSuccess({ formule })))),
    );
  });

  salvaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.saveAtto),
      switchMap((request) =>
        this.#httpService.saveAtto(request.atto_request, request.attachments).pipe(
          map((atto_response) => {
            this.#notifService.addNotification('Atto salvato con successo e visibile all\'interno della sezione "Gestione Inserzioni"');
            return GestioneAttoActions.saveAttoSuccess({ atto_id: atto_response.ret_value as number });
          }),
        ),
      ),
    );
  });
}
