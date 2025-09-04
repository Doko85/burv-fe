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
  selectSottotipo,
  selectStrutture,
  selectTipo_pagamento,
  selectTipologie_enti,
} from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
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
  selector: 'app-form-avvisi',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    AsyncPipe,
    AttachmentsComponent,
    RequiredAsteriskDirective,
    AutoCompleteModule,
    EnteInserzionistaAutocompleteComponent,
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

  tipo_atto = input.required<ListItem>();
  id_act = input<number>();
  entiInserzionista$: Observable<Record<string, ListItem[]>>;
  strutture$: Observable<ListItem[]>;

  defaultEnte?: ListItem;

  splitPaymentList: ListItem[] = SPLIT_PAYMENT;

  readonly #store = inject(Store);

  readonly #destroyRef = inject(DestroyRef);
  readonly #userSessionService = inject(UserSessionService);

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
    this.entiInserzionista$ = this.#store.select(selectEnti_inserzionista);
    this.strutture$ = this.#store.select(selectStrutture);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getEnteUtente());
    this.#store.dispatch(GestioneAttoActions.getTipologieEnti());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());
    this.defaultEnte = this.getEnteListItem();

    if (this.#userSessionService.userHasFunctionality('Func_Solo_Un_Ente')) {
      this.enteUtente$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((ente_inserzionista) => {
        if (ente_inserzionista) {
          this.form().get('ente_inserzionista')!.setValue(ente_inserzionista.dsEnte);
          this.form().get('ente_inserzionista_code')!.setValue(ente_inserzionista.codeEnte);
          this.form().get('ente_inserzionista_type')!.setValue(ente_inserzionista.tipoEnteId);
          this.defaultEnte = { value: ente_inserzionista.codeEnte, grouped: ente_inserzionista.tipoEnteId.toString() };
          this.form().get('ente_inserzionista')?.disable();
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
          codEnte: this.form().get('ente_inserzionista_code')?.value,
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
      this.codice_fatturazione = prefisso_strutture;
      if (this.form().get('ente_inserzionista_code')?.value === '227') {
        const new_cod_fatt = this.codice_fatturazione?.find((x) => x.id == -1);
        if (new_cod_fatt) {
          this.form().get('codice_fatturazione')?.setValue(new_cod_fatt.id);
          this.selectedFatt = new_cod_fatt;
        }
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
          }
        },
      });
    this.updateCodFatturazione();
  }

  getEnti(e: AutoCompleteCompleteEvent) {
    this.#store.dispatch(GestioneAttoActions.getEnti({ query: e && e.query ? e.query.toString() : undefined }));
  }

  enteSelected(selected: ListItem) {
    this.form().get('ente_inserzionista_code')?.setValue(selected.value);
    this.form().get('ente_inserzionista_type')?.setValue(selected.grouped);
    this.updateCodFatturazione();
  }

  structSelected(selected: ListItem) {
    this.form().get('struttura_code')?.setValue(selected.value);
    this.form()
      .get('oggetto')
      ?.setValue(
        this.upsertStructFragment(this.oggetto ?? '', selected.description as string)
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
      node = document.createElement('span');
      node.setAttribute('data-slot', 'struct');
      container.appendChild(node);
    }

    node.textContent = value ?? '';
    return container.innerHTML; // restituisce di nuovo il FRAMMENTO
  }

  updateCodFatturazione() {
    if (this.sottotipo && this.ente) {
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

  get oggetto(): string {
    return this.form().get('oggetto')?.value;
  }

  get ente() {
    return this.form().get('ente_inserzionista_code')?.value;
  }

  get ente_type() {
    return this.form().get('ente_inserzionista_type')?.value;
  }

  getEnteListItem() {
    return { value: this.ente, grouped: this.ente_type } as ListItem;
  }

  get struttura_code() {
    return this.form().get('struttura_code')?.value;
  }

  getStrutturaListItem() {
    return { value: this.struttura_code } as ListItem;
  }
}
