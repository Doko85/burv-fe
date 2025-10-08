import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectCodice_fatturazione } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { atLeastOneSibling } from '@providers/validators/atLeastOneWhenBothVisible';

import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-pas-pvia',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AttachmentsComponent, RequiredAsteriskDirective],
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

  readonly #userSessionService = inject(UserSessionService);
  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  codici_fatturazione?: CodiceFatturazione[];
  cod_fatt_deafult?: number;

  constructor() {
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione({ idTipologiaAtto: this.tipo_atto().value as number }));

    this.codice_fatturazione$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((codici_fatturazione) => {
      this.codici_fatturazione = codici_fatturazione;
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
    this.form()
      .get('cod_uni_ou')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.form().get('note_ou')?.updateValueAndValidity({ onlySelf: true, emitEvent: false }));

    this.form()
      .get('note_ou')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe(() => this.form().get('cod_uni_ou')?.updateValueAndValidity({ onlySelf: true, emitEvent: false }));
  }

  revalutateCodFatt() {
    this.manageTariffario();
    this.managePayment();
    this.manageFattExtraFields();
    this.setExtraInfoFattLenght();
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
        if (this.isInserzionista == false) {
          this.form().get('cod_uni_ou')?.setValue('0000000');
        }
        break;
      case '-99': {
        if (this.selectedFatt?.fG_FIELD_CODDESTINATARIO || this.selectedFatt?.fG_FIELD_CODUFFICIO)
          this.form()
            .get('cod_uni_ou')
            ?.setValidators([atLeastOneSibling('note_ou')]);
        if (this.isInserzionista == false) {
          this.form().get('cod_uni_ou')?.setValue('0000000');
        }
        this.form()
          .get('note_ou')
          ?.setValidators([atLeastOneSibling('cod_uni_ou')]);
        break;
      }
    }
    this.form().get('cod_uni_ou')?.updateValueAndValidity();
    this.form().get('note_ou')?.updateValueAndValidity();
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

  manageTariffario() {
    this.hideTariffario.emit(this.codice_fatturazione == '-1');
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
