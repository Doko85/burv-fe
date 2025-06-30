import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';
import { NotifService } from '@providers/services/notif.service';

import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { exhaustMap, map, switchMap } from 'rxjs';

import { GestioneAttoActions } from './gestione-atto.actions';

@Injectable()
export class GestioneAttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(GestioneAttoHttpService);
  readonly #router = inject(Router);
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

  codiceFatturazione$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getCodiceFatturazione),
      switchMap((request) =>
        this.#httpService
          .getCodiceFatturazione(request)
          .pipe(map((codice_fatturazione) => GestioneAttoActions.getCodiceFatturazioneSuccess({ codice_fatturazione }))),
      ),
    );
  });

  tipoPagamento$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTipoPagamento),
      switchMap(() => this.#httpService.getTipoPagamento().pipe(map((tipo_pagamento) => GestioneAttoActions.getTipoPagamentoSuccess({ tipo_pagamento })))),
    );
  });

  formule$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getFormule),
      switchMap((request) => this.#httpService.getFormule(request.tipoAtto).pipe(map((formule) => GestioneAttoActions.getFormuleSuccess({ formule })))),
    );
  });

  azione$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getAzione),
      switchMap((request) =>
        this.#httpService
          .getFormule(request.tipoAtto, request.codeFiled)
          .pipe(map((azioni) => GestioneAttoActions.getAzioneSuccess({ azione: azioni?.length > 0 ? azioni[0] : undefined }))),
      ),
    );
  });

  salvaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.saveAtto),
      exhaustMap((request) =>
        this.#httpService.saveAtto(request.atto_request, request.attachments).pipe(
          map((atto_response) => {
            this.#notifService.addNotification('Atto salvato con successo e visibile all\'interno della sezione "Gestione Inserzioni"');
            this.#router.navigateByUrl('/');
            return GestioneAttoActions.saveAttoSuccess({ atto_id: atto_response.ret_value as number });
          }),
        ),
      ),
    );
  });

  strutture$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getStrutture),
      switchMap((request) =>
        this.#httpService.getStrutture(request.tipoAtto, request.filter).pipe(map((strutture) => GestioneAttoActions.getStruttureSuccess({ strutture }))),
      ),
    );
  });

  prefissoStrutture$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getPrefissoStrutture),
      switchMap(() =>
        this.#httpService.getPrefissoStrutture().pipe(map((prefisso_strutture) => GestioneAttoActions.getPrefissoStruttureSuccess({ prefisso_strutture }))),
      ),
    );
  });

  sottotipo$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getSottotipo),
      switchMap((request) => this.#httpService.getSottotipo(request.tipoAtto).pipe(map((sottotipo) => GestioneAttoActions.getSottotipoSuccess({ sottotipo })))),
    );
  });

  ente_utente$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getEnteUtente),
      switchMap(() => this.#httpService.getEnteUtente().pipe(map((ente_utente) => GestioneAttoActions.getEnteUtenteSuccess({ ente_utente })))),
    );
  });

  tipologie_enti$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTipologieEnti),
      switchMap(() => this.#httpService.getTipologieEnti().pipe(map((tipologie_enti) => GestioneAttoActions.getTipologieEntiSuccess({ tipologie_enti })))),
    );
  });

  enti_autore$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getEnteAutore),
      switchMap((request) =>
        this.#httpService.getEntiAutore(request.id_tipo_ente).pipe(map((enti_autore) => GestioneAttoActions.getEnteAutoreSuccess({ enti_autore }))),
      ),
    );
  });

  statiAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getStatiAtto),
      switchMap(({ attoSearchType }) =>
        this.#httpService.getStates(attoSearchType).pipe(map((stati_atto) => GestioneAttoActions.getStatiAttoSuccess({ stati_atto }))),
      ),
    );
  });

  allEntiinserzionista$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getAllEntiInserzionista),
      switchMap(({ query }) =>
        this.#httpService
          .getAllEntiInserzionista(query)
          .pipe(map((enti_inserzionista) => GestioneAttoActions.getAllEntiInserzionistaSuccess({ enti_inserzionista }))),
      ),
    );
  });

  tariffario_atto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTariffarioAtto),
      switchMap((request) =>
        this.#httpService.getTariffarioAtto(request.atto_request, request.attachments).pipe(
          map((tariffario_atto) => {
            return GestioneAttoActions.getTariffarioAttoSuccess({ tariffario_atto });
          }),
        ),
      ),
    );
  });

  rifiuta_atto_get$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getRifiutaAtto),
      switchMap((request) =>
        this.#httpService.getRifiutaAtto(request.id_atto).pipe(
          map((rifiuta_atto) => {
            return GestioneAttoActions.getRifiutaAttoSuccess({ rifiuta_atto });
          }),
        ),
      ),
    );
  });
}
