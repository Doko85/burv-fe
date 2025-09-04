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
  selectEnti_inserzionista,
  selectMateria,
  selectTipo_pagamento,
  selectTipologie_enti,
} from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';
import { UserSessionService } from '@providers/services/user-session.service';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { distinctUntilChanged, Observable } from 'rxjs';

@Component({
  selector: 'app-form-atti-enti-vari',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    AsyncPipe,
    AttachmentsComponent,
    RequiredAsteriskDirective,
    AutoCompleteModule,
    EnteInserzionistaAutocompleteComponent,
  ],
  templateUrl: './form-atti-enti-vari.component.html',
  styleUrl: './form-atti-enti-vari.component.scss',
})
export class FormAttiEntiVariComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  tipo_atto = input.required<ListItem>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  id_act = input<number>();
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  defaultEnte?: ListItem;

  splitPaymentList: ListItem[] = SPLIT_PAYMENT;

  readonly #store = inject(Store);

  readonly #destroyRef = inject(DestroyRef);
  readonly #userSessionService = inject(UserSessionService);

  enteUtente$: Observable<Ente | undefined>;
  tipologieEnti$: Observable<ListItem[]>;
  enti_autore$: Observable<ListItem[]>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  codice_fatturazione?: CodiceFatturazione[];
  selectedFatt?: CodiceFatturazione;
  tipo_pagamento$?: Observable<ListItem[]>;
  materia$: Observable<ListItem[]>;

  constructor() {
    this.materia$ = this.#store.select(selectMateria);
    this.enteUtente$ = this.#store.select(selectEnte_utente);
    this.tipologieEnti$ = this.#store.select(selectTipologie_enti);
    this.enti_autore$ = this.#store.select(selectEnti_autore);
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
    this.entiInserzionista$ = this.#store.select(selectEnti_inserzionista);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getEnteUtente());
    this.#store.dispatch(GestioneAttoActions.getTipologieEnti());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());
    this.defaultEnte = this.getEnteListItem();
    // this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione({ idTipologiaAtto: this.tipo_atto().value as number }));

    if (this.#userSessionService.userHasFunctionality('Func_Solo_Un_Ente')) {
      this.enteUtente$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((ente_inserzionista) => {
        if (ente_inserzionista) {
          this.form().get('ente_inserzionista')!.setValue(ente_inserzionista.dsEnte);
          this.form().get('ente_inserzionista_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_inserzionista_type')!.setValue(ente_inserzionista.tipoEnteId);
          this.defaultEnte = { value: ente_inserzionista.codeEnte, grouped: ente_inserzionista.tipoEnteId.toString() };
          this.form().get('ente_inserzionista')?.disable();
          this.updateCodFatturazione();
        }
      });
    }

    if (this.isInserzionista) {
      this.form().get('numero_atto')?.setValidators([Validators.required]);
      this.form().get('data_atto')?.setValidators([Validators.required]);
      this.form().get('ufficio_referente')?.setValidators([Validators.required]);
      this.form().get('numero_telefono')?.setValidators([Validators.required]);
      this.form().get('indirizzo_email')?.setValidators([Validators.required]);
    } else {
      this.form().get('numero_atto')?.setValidators([]);
      this.form().get('data_atto')?.setValidators([]);
      this.form().get('ufficio_referente')?.setValidators([]);
      this.form().get('numero_telefono')?.setValidators([]);
      this.form().get('indirizzo_email')?.setValidators([]);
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

    this.codice_fatturazione$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((codici_fatturazione) => {
      this.codice_fatturazione = codici_fatturazione;
      if (this.form().get('codice_fatturazione') && !this.selectedFatt) {
        this.selectedFatt = this.codice_fatturazione?.find((x) => x.id == this.form().get('codice_fatturazione')?.value);
        this.setExtraInfoFattLenght();
      }
    });

    this.form()
      .get('codice_fatturazione')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (value: number) => {
          if (value) {
            this.selectedFatt = this.codice_fatturazione?.find((x) => x.id == value);

            this.form().get('split_payment')?.setValidators([]);
            this.form().get('tipo_pagamento')?.setValidators([]);
            if (value != -1) {
              this.form().get('split_payment')?.setValidators([Validators.required]);
              this.form().get('tipo_pagamento')?.setValidators([Validators.required]);
            }
            this.form().get('split_payment')?.updateValueAndValidity();
            this.form().get('tipo_pagamento')?.updateValueAndValidity();

            this.setExtraInfoFattLenght();
          }
        },
      });

    this.updateCodFatturazione();
  }

  setExtraInfoFattLenght() {
    let total = 0;
    if (this.selectedFatt?.fG_FIELD_CODDESTINATARIO) total++;
    if (this.selectedFatt?.fG_FIELD_CODUFFICIO) total++;
    if (this.selectedFatt?.fG_FIELD_NOTE) total++;
    if (this.selectedFatt?.fG_FIELD_PEC) total++;
    this.extraInfoFattLenght = total > 0 ? 6 / total : total;
  }

  extraInfoFattLenght = 0;

  getEnti(e: AutoCompleteCompleteEvent) {
    this.#store.dispatch(GestioneAttoActions.getEnti({ query: e && e.query ? e.query.toString() : undefined }));
  }

  enteSelected(selected: ListItem) {
    this.form().get('ente_inserzionista')?.setValue(selected.value);
    this.form().get('ente_inserzionista_code')?.setValue(selected.value);
    this.form().get('ente_inserzionista_type')?.setValue(selected.grouped);
    this.updateCodFatturazione();
  }

  updateCodFatturazione() {
    if (this.ente_code) {
      this.#store.dispatch(
        GestioneAttoActions.getCodiceFatturazione({
          idTipologiaAtto: this.tipo_atto().value as number,
          idSottoTipologiaAtto: this.form().get('tipo_Concorso')?.value as number,
          codEnte: this.form().get('ente_inserzionista_code')?.value,
        }),
      );
      this.form().get('codice_fatturazione')?.enable();
    } else {
      this.form().get('codice_fatturazione')?.disable();
    }
    if (this.form().get('codice_fatturazione')) {
      this.setExtraInfoFattLenght();
    }
  }

  get showCodUfficio() {
    return this.form().get('codice_fatturazione')?.value == -1;
  }

  get ente_code() {
    return this.form().get('ente_inserzionista_code')?.value;
  }

  get ente_type() {
    return this.form().get('ente_inserzionista_type')?.value;
  }

  get isInserzionista(): boolean {
    return this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase();
  }

  getEnteListItem() {
    return { value: this.ente_code, grouped: this.ente_type } as ListItem;
  }
}
