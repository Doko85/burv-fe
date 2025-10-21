import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { SPLIT_PAYMENT } from '@data/split-payment';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { Ente } from '@features/gestione-atto/models/ente.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectCodice_fatturazione, selectEnte_utente, selectSottotipo, selectTipo_pagamento } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { EnteAutocompleteComponent } from '@features/ricerca-atti/shared/ente-autocomplete/ente-autocomplete.component';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { atLeastOneSibling } from '@providers/validators/atLeastOneWhenBothVisible';

import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { distinctUntilChanged, Observable } from 'rxjs';

@Component({
  selector: 'app-form-concorsi',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    AsyncPipe,
    AttachmentsComponent,
    RequiredAsteriskDirective,
    AutoCompleteModule,
    EnteAutocompleteComponent,
    CommonModule,
  ],
  templateUrl: './form-concorsi.component.html',
  styleUrl: './form-concorsi.component.scss',
})
export class FormConcorsiComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  hideTariffario = output<boolean>();
  tipo_atto = input.required<ListItem>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  id_act = input<number>();

  splitPaymentList: ListItem[] = SPLIT_PAYMENT;

  readonly #store = inject(Store);

  readonly #destroyRef = inject(DestroyRef);
  readonly #userSessionService = inject(UserSessionService);

  sottotipo$: Observable<ListItem[]>;
  enteUtente$: Observable<Ente | undefined>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  tipo_pagamento$?: Observable<ListItem[]>;

  codici_fatturazione?: CodiceFatturazione[];
  cod_fatt_deafult?: number;

  idEnte?: number;

  constructor() {
    this.sottotipo$ = this.#store.select(selectSottotipo);
    this.enteUtente$ = this.#store.select(selectEnte_utente);
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getEnteUtente());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());

    this.cod_fatt_deafult = this.codice_fatturazione;

    this.updateCodFatturazione();

    if (this.isInserzionista) {
      this.form().get('ufficio_referente')?.setValidators([Validators.required]);
      this.form().get('numero_telefono')?.setValidators([Validators.required]);
      this.form().get('indirizzo_email')?.setValidators([Validators.required]);
    } else {
      this.form().get('ufficio_referente')?.disable();
      this.form().get('numero_telefono')?.disable();
      this.form().get('indirizzo_email')?.disable();
    }

    if (this.#userSessionService.userHasFunctionality('Func_Solo_Un_Ente')) {
      this.enteUtente$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((ente_inserzionista) => {
        if (ente_inserzionista) {
          // this.form().get('ente_inserzionista')!.setValue(ente_inserzionista.dsEnte);
          this.form().get('ente_inserzionista_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_inserzionista_type')!.setValue(ente_inserzionista.tipoEnteId);

          this.form().get('ente_autore_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_autore_type')!.setValue(ente_inserzionista.tipoEnteId);
          // this.defaultEnte = { value: ente_inserzionista.codeEnte, grouped: ente_inserzionista.tipoEnteId.toString() };
          this.form().get('ente_inserzionista_code')?.disable();
        }
      });
    }

    this.form()
      .get('tipo_Concorso')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (): void => {
          this.updateCodFatturazione();
        },
      });

    if (this.form().get('tipo_Concorso')?.value) {
      this.#store.dispatch(
        GestioneAttoActions.getCodiceFatturazione({
          idTipologiaAtto: this.tipo_atto().value as number,
          idSottoTipologiaAtto: this.form().get('tipo_Concorso')?.value as number,
          codEnte: this.ente_inserzionista_code,
        }),
      );
      this.updateCodFatturazione();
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
      this.codici_fatturazione = prefisso_strutture;
      this.revalutateCodFatt();
    });

    this.form()
      .get('codice_fatturazione')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (value: number) => {
          if (value) {
            this.revalutateCodFatt();
          }
        },
      });

    this.updateCodFatturazione();

    this.form()
      .get('oggetto')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (): void => {
          this.setCodUniRequired();
          this.manageTariffario();
        },
      });
    this.form()
      .get('testo')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (): void => {
          this.setCodUniRequired();
          this.manageTariffario();
        },
      });
    this.form()
      .get('dsSottoscrivente')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (): void => {
          this.setCodUniRequired();
          this.manageTariffario();
        },
      });
    this.form()
      .get('cod_uni_ou')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.form().get('note_ou')?.updateValueAndValidity({ onlySelf: true, emitEvent: false }));

    this.form()
      .get('note_ou')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.form().get('cod_uni_ou')?.updateValueAndValidity({ onlySelf: true, emitEvent: false }));
  }

  managePayment() {
    this.form().get('split_payment')?.setValidators([]);
    this.form().get('tipo_pagamento')?.setValidators([]);
    if (this.codice_fatturazione != -1) {
      this.form().get('split_payment')?.setValidators([Validators.required]);
      this.form().get('tipo_pagamento')?.setValidators([Validators.required]);
    }
    this.form().get('split_payment')?.updateValueAndValidity();
    this.form().get('tipo_pagamento')?.updateValueAndValidity();
  }

  manageFattExtraFields() {
    if (this.cod_fatt_deafult != this.codice_fatturazione) {
      this.form().get('cod_uni_ou')?.reset();
      this.form().get('note_ou')?.reset();
      this.cod_fatt_deafult = this.codice_fatturazione;
    }

    this.form().get('cod_uni_ou')?.setValidators([]);
    this.form().get('note_ou')?.setValidators([]);

    switch (this.codice_fatturazione) {
      case '-1': {
        this.setCodUniRequired();
        break;
      }
      case '0':
        if (this.selectedFatt?.fG_FIELD_CODDESTINATARIO || this.selectedFatt?.fG_FIELD_CODUFFICIO)
          this.form().get('cod_uni_ou')?.setValidators([Validators.required]);
        if (!this.form().get('cod_uni_ou')?.value && this.isInserzionista == false && this.ente_inserzionista_code !== '050') {
          this.form().get('cod_uni_ou')?.setValue('0000000');
        }
        break;
      case '-99': {
        if (this.selectedFatt?.fG_FIELD_CODDESTINATARIO || this.selectedFatt?.fG_FIELD_CODUFFICIO)
          this.form()
            .get('cod_uni_ou')
            ?.setValidators([atLeastOneSibling('note_ou')]);
        // if (this.isInserzionista == false) {
        //   this.form().get('cod_uni_ou')?.setValue('0000000');
        // }
        this.form()
          .get('note_ou')
          ?.setValidators([atLeastOneSibling('cod_uni_ou')]);
        break;
      }
    }
    this.form().get('cod_uni_ou')?.updateValueAndValidity();
    this.form().get('note_ou')?.updateValueAndValidity();
  }

  revalutateCodFatt() {
    this.manageTariffario();
    this.managePayment();
    this.manageFattExtraFields();
    this.setExtraInfoFattLenght();
  }

  manageTariffario() {
    this.hideTariffario.emit(this.codice_fatturazione == '-1' && !this.isCodUniRequired);
  }

  extraInfoFattLenght = 0;
  setExtraInfoFattLenght() {
    let total = 0;
    if (this.selectedFatt?.fG_FIELD_CODDESTINATARIO) total++;
    if (this.selectedFatt?.fG_FIELD_CODUFFICIO) total++;
    if (this.selectedFatt?.fG_FIELD_NOTE) total++;
    if (this.selectedFatt?.fG_FIELD_PEC) total++;
    this.extraInfoFattLenght = total > 0 ? 6 / total : total;
  }

  setCodUniRequired() {
    if (this.codice_fatturazione == '-1') {
      if (this.isCodUniRequired) {
        this.form().get('cod_uni_ou')?.setValidators([Validators.required]);
      } else {
        this.form().get('cod_uni_ou')?.setValidators([]);
      }
      this.form().get('cod_uni_ou')?.updateValueAndValidity();
    }
  }

  get isCodUniRequired(): boolean {
    return this.codice_fatturazione === '-1' && this.isTextGreaterThan;
  }

  get isTextGreaterThan() {
    const oggetto = this.stripHtml(this.form().get('oggetto')?.value || '');
    const testo = this.stripHtml(this.form().get('testo')?.value || '');
    const dsSottoscrivente = this.stripHtml(this.form().get('dsSottoscrivente')?.value || '');

    return oggetto + testo + dsSottoscrivente > 1500;
  }

  stripHtml(html: string): number {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return (doc.body.textContent || '').length;
  }

  getEnti(e: AutoCompleteCompleteEvent) {
    this.#store.dispatch(GestioneAttoActions.getEnti({ query: e && e.query ? e.query.toString() : undefined }));
  }

  inserzionistaSelected(selected: ListItem | null) {
    this.form().get('ente_inserzionista_type')?.setValue(selected?.grouped);
    this.form().get('ente_inserzionista_desc')?.setValue(selected?.description);
    if (!this.form().get('ente_autore_code')?.value && this.ente_inserzionista_code && this.ente_inserzionista_type) {
      this.form().get('ente_autore_code')!.setValue(this.ente_inserzionista_code);
      this.form().get('ente_autore_type')!.setValue(this.ente_inserzionista_type);
    }
    this.updateCodFatturazione();
  }

  autoreSelected(selected: ListItem | null) {
    this.form().get('ente_autore_type')?.setValue(selected?.grouped);
  }

  updateCodFatturazione() {
    if (this.sottotipo && this.ente_inserzionista_code) {
      this.#store.dispatch(
        GestioneAttoActions.getCodiceFatturazione({
          idTipologiaAtto: this.tipo_atto().value as number,
          idSottoTipologiaAtto: this.form().get('tipo_Concorso')?.value as number,
          codEnte: this.ente_inserzionista_code,
        }),
      );
      this.form().get('codice_fatturazione')?.enable();
    } else {
      this.form().get('codice_fatturazione')?.disable();
    }
  }

  get showCodUfficio() {
    return this.codice_fatturazione == '-1';
  }

  get sottotipo() {
    return this.form().get('tipo_Concorso')?.value;
  }

  get tipo_pagamento() {
    return this.form().get('tipo_pagamento');
  }

  get ente_inserzionista_code() {
    return this.form().get('ente_inserzionista_code')?.value;
  }

  get ente_inserzionista_type() {
    return this.form().get('ente_inserzionista_type')?.value;
  }

  get cod_uni_ou() {
    return this.form().get('cod_uni_ou');
  }
  get codice_fatturazione() {
    return this.form().get('codice_fatturazione')?.value?.toString();
  }

  get selectedFatt() {
    if (this.codice_fatturazione) {
      return this.codici_fatturazione?.find((x) => x.id == this.codice_fatturazione);
    }
    return null;
  }

  get isInserzionista(): boolean {
    return this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase();
  }
}
