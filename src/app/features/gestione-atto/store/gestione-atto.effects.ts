import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Action, Store } from '@ngrx/store';
import { GestioneAttoHttpService } from '@providers/services/http/gestione-atto-http.service';
import { NotifService } from '@providers/services/notif.service';
import { AttoActions } from '@store/actions/atto.actions';

import { inject, Injectable } from '@angular/core';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { catchError, exhaustMap, filter, iif, map, merge, mergeMap, Observable, of, switchMap, withLatestFrom } from 'rxjs';

import { selectAtto_integrale, selectMateria, selectPrefisso_strutture, selectTipologie_enti, selectTypes } from '.';
import { GestioneAttoActions } from './gestione-atto.actions';

@Injectable()
export class GestioneAttoEffects {
  readonly #actions = inject(Actions);
  readonly #httpService = inject(GestioneAttoHttpService);
  readonly #notifService = inject(NotifService);
  readonly #dialogService = inject(DialogService);
  readonly #store = inject(Store);
  dialogRef?: DynamicDialogRef;

  types$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getTypes),
      withLatestFrom(this.#store.select(selectTypes)),
      switchMap(([, types]) => {
        if (types?.length) {
          return of(GestioneAttoActions.getTypesSuccess({ types }));
        } else {
          return this.#httpService.getTypes().pipe(map((types) => GestioneAttoActions.getTypesSuccess({ types })));
        }
      }),
    );
  });

  materia$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getMateria),
      withLatestFrom(this.#store.select(selectMateria)),
      switchMap(([, materia]) => {
        if (materia?.length) {
          return of(GestioneAttoActions.getMateriaSuccess({ materia }));
        } else {
          return this.#httpService.getMateria().pipe(map((materia) => GestioneAttoActions.getMateriaSuccess({ materia })));
        }
      }),
    );
  });

  attoIntegrale$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getAttoIntegrale),
      withLatestFrom(this.#store.select(selectAtto_integrale)),
      switchMap(([, atto_integrale]) => {
        if (atto_integrale?.length) {
          return of(GestioneAttoActions.getAttoIntegraleSuccess({ atto_integrale }));
        } else {
          return this.#httpService.getAttoIntegrale().pipe(map((atto_integrale) => GestioneAttoActions.getAttoIntegraleSuccess({ atto_integrale })));
        }
      }),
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
      switchMap((request) => this.#httpService.getFormule(request.filter).pipe(map((formule) => GestioneAttoActions.getFormuleSuccess({ formule })))),
    );
  });

  azione$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getAzione),
      switchMap((request) =>
        this.#httpService
          .getFormule(request.filter)
          .pipe(map((azioni) => GestioneAttoActions.getAzioneSuccess({ azione: azioni?.length > 0 ? azioni[0] : undefined }))),
      ),
    );
  });

  chackNumAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.checkActNumber),
      switchMap((request) =>
        this.#httpService.checkActNumber(request.atto_request).pipe(
          map((isValid) => {
            return GestioneAttoActions.checkActNumberIsValid({ act_number_valid: isValid });
          }),
          catchError(() => {
            return of(GestioneAttoActions.checkActNumberIsValid({ act_number_valid: false }));
            // Oppure emetti una action dedicata tipo checkActNumberError
          }),
        ),
      ),
    );
  });

  chackDateAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.checkActDate),
      switchMap((request) =>
        this.#httpService.checkActDate(request.atto_request).pipe(
          map((isValid) => {
            return GestioneAttoActions.checkActDateIsValid({ act_date_valid: isValid });
          }),
          catchError(() => {
            return of(GestioneAttoActions.checkActDateIsValid({ act_date_valid: false }));
            // Oppure emetti una action dedicata tipo checkActNumberError
          }),
        ),
      ),
    );
  });

  salvaAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.saveAtto),
      exhaustMap((request) =>
        this.#httpService.saveAtto(request.atto_request, request.attachments).pipe(
          map((atto_response) => atto_response.ret_value),
          filter((atto_id): atto_id is number => !!atto_id),
          switchMap((atto_id: number) => {
            const success$: Observable<Action> = iif(
              () => request.attachments.some((file) => !file.idAllegato),
              of(
                GestioneAttoActions.saveAttoSuccess({ atto_id }),
                GestioneAttoActions.getTariffarioAtto({ atto_request: request.atto_request, attachments: request.attachments }),
                AttoActions.getActAttachemnts({ act_id: atto_id }),
              ),
              of(
                GestioneAttoActions.saveAttoSuccess({ atto_id }),
                GestioneAttoActions.getTariffarioAtto({ atto_request: request.atto_request, attachments: request.attachments }),
              ),
            );

            if (!request.atto_request.idAtto && !!atto_id) {
              if (request.action == 'send') {
                const dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
                  data: {
                    message: 'Atto inviato con successo <br> Codice interno: <strong>' + atto_id + '</strong>',
                    showReject: false,
                    confirmLabel: 'Chiudi',
                    confirm: () => {
                      window.location.href = '/';
                    },
                  },
                  header: 'Invio atto',
                });

                return dialogRef!.onClose.pipe(
                  filter((value) => !!value),
                  mergeMap(() => {
                    return of(AttoActions.setActionExecuted({ actionExecuted: { succeded: true } }));
                  }),
                );
              } else {
                const dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
                  data: {
                    message: 'Atto inserito con successo <br> Codice interno: <strong>' + atto_id + '</strong>',
                    showReject: false,
                    confirmLabel: 'Ok',
                  },
                  header: 'Salvataggio atto',
                });
                return dialogRef!.onClose.pipe(
                  filter((value) => !!value),
                  mergeMap(() => {
                    switch (request.action) {
                      case 'validate':
                        this.#notifService.addNotification('Atto validato con successo.', 'success', 5000);
                        return merge(success$, of(AttoActions.setActionExecuted({ actionExecuted: { succeded: true } })));
                      case 'save':
                        return success$;
                      default:
                        return success$;
                    }
                  }),
                );
              }
            } else {
              switch (request.action) {
                case 'validate': {
                  this.#notifService.addNotification('Atto validato con successo.', 'success', 5000);
                  return of(AttoActions.setActionExecuted({ actionExecuted: { succeded: true } }));
                }
                case 'send': {
                  this.#dialogService.open(ConfirmDialogComponent, {
                    data: {
                      message: 'Atto inviato con successo',
                      confirmLabel: 'Chiudi',
                      showReject: false,
                      confirm: () => {
                        window.location.href = '/';
                      },
                    },
                    width: '30%',
                    modal: true,
                  });
                  // this.#notifService.addNotification('L’ atto [' + atto_id + '] inviato con successo', 'success', 5000);
                  return of(AttoActions.setActionExecuted({ actionExecuted: { succeded: true } }));
                }
                case 'save': {
                  this.#notifService.addNotification('Atto salvato con successo e visibile all\'interno della sezione "Gestione Inserzioni"', 'success', 5000);
                  return success$;
                }
                default:
                  return success$;
              }
            }
          }),
        ),
      ),
    );
  });

  // saveActSuccess$ = createEffect(
  //   () => {
  //     return this.#actions.pipe(
  //       ofType(GestioneAttoActions.saveAttoSuccess),
  //       tap(() => this.#router.navigateByUrl('/')),
  //     );
  //   },
  //   { dispatch: false },
  // );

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
      withLatestFrom(this.#store.select(selectPrefisso_strutture)),
      switchMap(([, prefisso_strutture]) => {
        if (prefisso_strutture?.length) {
          return of(GestioneAttoActions.getPrefissoStruttureSuccess({ prefisso_strutture }));
        } else {
          return this.#httpService
            .getPrefissoStrutture()
            .pipe(map((prefisso_strutture) => GestioneAttoActions.getPrefissoStruttureSuccess({ prefisso_strutture })));
        }
      }),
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
      withLatestFrom(this.#store.select(selectTipologie_enti)),
      switchMap(([, tipologie_enti]) => {
        if (tipologie_enti?.length) {
          return of(GestioneAttoActions.getTipologieEntiSuccess({ tipologie_enti }));
        } else {
          return this.#httpService.getTipologieEnti().pipe(map((tipologie_enti) => GestioneAttoActions.getTipologieEntiSuccess({ tipologie_enti })));
        }
      }),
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
      switchMap((request) =>
        this.#httpService
          .getAllEntiInserzionista(request.query, request.filterOnlyCode, request.type_ente)
          .pipe(map((enti_inserzionista) => GestioneAttoActions.getAllEntiInserzionistaSuccess({ enti_inserzionista }))),
      ),
    );
  });

  enti$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getEnti),
      switchMap(({ query }) => this.#httpService.getEnti(query).pipe(map((enti) => GestioneAttoActions.getEntiSuccess({ enti })))),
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

  getOperazioniAtto$ = createEffect(() => {
    return this.#actions.pipe(
      ofType(GestioneAttoActions.getOperazioniAtto),
      switchMap(() => this.#httpService.getActOperations().pipe(map((operazioni_atto) => GestioneAttoActions.getOperazioniAttoSuccess({ operazioni_atto })))),
    );
  });
}
