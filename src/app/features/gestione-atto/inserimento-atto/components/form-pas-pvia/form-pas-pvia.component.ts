import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectCodice_fatturazione } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Observable, withLatestFrom } from 'rxjs';

@Component({
  selector: 'app-form-pas-pvia',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent, RequiredAsteriskDirective],
  templateUrl: './form-pas-pvia.component.html',
  styleUrl: './form-pas-pvia.component.scss',
})
export class FormPasPviaComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  hideTariffario = output<boolean>();
  tipo_atto = input.required<ListItem>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  id_act = input<number>();

  selectedFatt?: CodiceFatturazione;

  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  codice_fatturazione$: Observable<CodiceFatturazione[]>;

  constructor() {
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione({ idTipologiaAtto: this.tipo_atto().value as number }));

    this.form()
      .get('codice_fatturazione')
      ?.valueChanges.pipe(withLatestFrom(this.codice_fatturazione$), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([value, codice_fatturazione]) => {
          if (value) {
            this.selectedFatt = codice_fatturazione?.find((x) => x.id == value);

            this.form().get('split_payment')?.setValidators([]);
            this.form().get('tipo_pagamento')?.setValidators([]);
            if (value != -1) {
              this.form().get('split_payment')?.setValidators([Validators.required]);
              this.form().get('tipo_pagamento')?.setValidators([Validators.required]);
            }
            this.form().get('split_payment')?.updateValueAndValidity();
            this.form().get('tipo_pagamento')?.updateValueAndValidity();
            this.manageTariffario();
          }
        },
      });
  }
  manageTariffario() {
    this.hideTariffario.emit(this.codice_fatturazione == '-1');
  }

  get codice_fatturazione() {
    return this.form().get('codice_fatturazione')?.value?.toString();
  }
}
