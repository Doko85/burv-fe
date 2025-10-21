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
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { User } from '@models/types/user.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { atLeastOneSibling } from '@providers/validators/atLeastOneWhenBothVisible';
import { selectUser } from '@store/selectors/account.selectors';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { distinctUntilChanged, Observable } from 'rxjs';

@Component({
  selector: 'app-form-avvisi',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    AsyncPipe,
    AttachmentsComponent,
    RequiredAsteriskDirective,
    AutoCompleteModule,
    EnteAutocompleteComponent,
    StrutturaAutocompleteComponent,
  ],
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
  hideTariffario = output<boolean>();
  profile$: Observable<User | undefined>;

  tipo_atto = input.required<ListItem>();
  id_act = input<number>();

  cod_fatt_deafult?: number;
  IsEnteEsterno?: boolean;

  splitPaymentList: ListItem[] = SPLIT_PAYMENT;

  readonly #store = inject(Store);

  readonly #destroyRef = inject(DestroyRef);
  readonly #userSessionService = inject(UserSessionService);

  sottotipo$: Observable<ListItem[]>;
  enteUtente$: Observable<Ente | undefined>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  codici_fatturazione?: CodiceFatturazione[];
  tipo_pagamento$?: Observable<ListItem[]>;

  constructor() {
    this.sottotipo$ = this.#store.select(selectSottotipo);
    this.enteUtente$ = this.#store.select(selectEnte_utente);
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
    this.profile$ = this.#store.select(selectUser);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getEnteUtente());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());

    this.cod_fatt_deafult = this.codice_fatturazione;

    //this.IsEnteEsterno = this.profile$.isEnteEsterno();

    this.updateCodFatturazione();

    if (this.isInserzionista) {
      this.form().get('ufficio_referente')?.setValidators([Validators.required]);
      //this.form().get('numero_telefono')?.setValidators([Validators.required]);
      //this.form().get('indirizzo_email')?.setValidators([Validators.required]);
      this.form()
        .get('numero_telefono')
        ?.setValidators([Validators.required, Validators.pattern('^[0-9\\s+\\-]{7,15}$')]);
      this.form().get('indirizzo_email')?.setValidators([Validators.required, Validators.email]);
    } else {
      this.form().get('ufficio_referente')?.disable();
      this.form().get('numero_telefono')?.disable();
      this.form().get('indirizzo_email')?.disable();
    }

    if (this.#userSessionService.userHasFunctionality('Func_Solo_Un_Ente')) {
      this.enteUtente$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((ente_inserzionista) => {
        if (ente_inserzionista) {
          this.form().get('ente_inserzionista_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_inserzionista_type')!.setValue(ente_inserzionista.tipoEnteId);
          this.form().get('ente_autore_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_autore_type')!.setValue(ente_inserzionista.tipoEnteId);
          this.form().get('ente_inserzionista_code')?.disable();
        }
      });
    }

    this.form()
      .get('tipo_Avviso')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (): void => {
          this.updateCodFatturazione();
        },
      });
    if (this.form().get('tipo_Avviso')?.value) {
      this.#store.dispatch(
        GestioneAttoActions.getCodiceFatturazione({
          idTipologiaAtto: this.tipo_atto().value as number,
          idSottoTipologiaAtto: this.form().get('tipo_Avviso')?.value as number,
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
      if (this.ente_inserzionista_code === '227') {
        const new_cod_fatt = this.codici_fatturazione?.find((x) => x.id == -1);
        if (new_cod_fatt) {
          this.form().get('codice_fatturazione')?.setValue(new_cod_fatt.id);
        }
      } else {
        this.revalutateCodFatt();
      }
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
    this.hideTariffario.emit(this.codice_fatturazione == '-1');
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

  structSelected(selected: ListItem | null) {
    this.form()
      .get('oggetto')
      ?.setValue(
        this.upsertStructFragment(this.oggetto ?? '', selected?.description as string)
          .toLowerCase()
          .replace(/\b(\w)/g, (s) => s.toUpperCase()),
      );
  }

  private PLACEHOLDER_SEL = '[data-slot="struct"], [name="tagToReplace"]';
  private upsertStructFragment(fragment: string, value: string): string {
    const container = document.createElement('div');
    container.innerHTML = fragment || '';

    let node = container.querySelector(this.PLACEHOLDER_SEL) as HTMLElement | null;

    if (!node) {
      // Se non esiste, lo aggiungo in coda (o dove preferisci).
      node = document.createElement('p');
      node.setAttribute('data-slot', 'struct');
      container.appendChild(node);
    }

    node.textContent = value ?? '';
    return container.innerHTML; // restituisce di nuovo il FRAMMENTO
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

  get sottotipo() {
    return this.form().get('tipo_Avviso')?.value;
  }

  get tipo_pagamento() {
    return this.form().get('tipo_pagamento');
  }

  get oggetto(): string {
    return this.form().get('oggetto')?.value;
  }

  get ente_inserzionista_code() {
    return this.form().get('ente_inserzionista_code')?.value;
  }

  get ente_inserzionista_type() {
    return this.form().get('ente_inserzionista_type')?.value;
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
