import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { SPLIT_PAYMENT } from '@data/split-payment';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { Ente } from '@features/gestione-atto/models/ente.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import {
  selectCodice_fatturazione,
  selectEnte_utente,
  selectEnti_autore,
  selectSottotipo,
  selectTipo_pagamento,
  selectTipologie_enti,
} from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { distinctUntilChanged, Observable } from 'rxjs';

@Component({
  selector: 'app-form-avvisi',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent, RequiredAsteriskDirective],
  templateUrl: './form-avvisi.component.html',
  styleUrl: './form-avvisi.component.scss',
})
export class FormAvvisiComponent implements OnInit {
  form = input.required<FormGroup>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();

  tipo_atto = input.required<ListItem>();
  id_act = input<number>();

  splitPaymentList: ListItem[] = SPLIT_PAYMENT;

  readonly #store = inject(Store);

  readonly #destroyRef = inject(DestroyRef);

  sottotipo$: Observable<ListItem[]>;
  enteUtente$: Observable<Ente | undefined>;
  tipologieEnti$: Observable<ListItem[]>;
  enti_autore$: Observable<ListItem[]>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  codice_fatturazione?: CodiceFatturazione[];
  selectedFatt?: CodiceFatturazione;
  tipo_pagamento$?: Observable<ListItem[]>;

  constructor() {
    this.sottotipo$ = this.#store.select(selectSottotipo);
    this.enteUtente$ = this.#store.select(selectEnte_utente);
    this.tipologieEnti$ = this.#store.select(selectTipologie_enti);
    this.enti_autore$ = this.#store.select(selectEnti_autore);
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getEnteUtente());
    this.#store.dispatch(GestioneAttoActions.getTipologieEnti());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());

    this.enteUtente$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((ente_inserzionista) => {
      if (ente_inserzionista) {
        this.form().get('ente_inserzionista')!.setValue(ente_inserzionista.dsEnte);
        this.form().get('ente_inserzionista_code')!.setValue(ente_inserzionista.codeEnte);
        this.form().get('ente_inserzionista_type')!.setValue(ente_inserzionista.tipoEnteId);
      }
    });

    this.form()
      .get('tipo_Avviso')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (tipo_Avviso: number): void => {
          this.#store.dispatch(
            GestioneAttoActions.getCodiceFatturazione({
              idTipologiaAtto: this.tipo_atto().value as number,
              idEnte: tipo_Avviso as number,
            }),
          );
          this.enabledCodiceFatturazione();
        },
      });
    if (this.form().get('tipo_Avviso')?.value) {
      this.#store.dispatch(
        GestioneAttoActions.getCodiceFatturazione({
          idTipologiaAtto: this.tipo_atto().value as number,
          idSottoTipologiaAtto: this.form().get('tipo_Avviso')?.value as number,
        }),
      );
    }

    this.form()
      .get('tipo_ente')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (tipo_ente: ListItem): void => {
          this.#store.dispatch(GestioneAttoActions.getEnteAutore({ id_tipo_ente: tipo_ente as number }));
        },
      });

    if (this.form().get('tipo_ente')?.value) {
      this.#store.dispatch(GestioneAttoActions.getEnteAutore({ id_tipo_ente: this.form().get('tipo_ente')?.value as number }));
    }

    this.codice_fatturazione$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((prefisso_strutture) => {
      this.codice_fatturazione = prefisso_strutture;
    });

    this.form()
      .get('codice_fatturazione')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (value: number) => {
          if (value != undefined) {
            this.selectedFatt = this.codice_fatturazione?.find((x) => x.id == value);
          }
        },
      });
    this.enabledCodiceFatturazione();
  }

  enabledCodiceFatturazione() {
    if (this.sottotipo) {
      this.form().get('codice_fatturazione')?.enable();
    } else {
      this.form().get('codice_fatturazione')?.disable();
    }
  }

  get showCodUfficio() {
    return this.form().get('codice_fatturazione')?.value == -1;
  }

  get sottotipo() {
    return this.form().get('tipo_Avviso')?.value;
  }

  get tipo_pagamento() {
    return this.form().get('tipo_pagamento');
  }
}
