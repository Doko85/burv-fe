import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ActCheckNumberDate } from '@features/gestione-atto/models/act-check-num-date';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectFormule, selectSottoscrivente, selectSottotipo } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { distinctUntilChanged, Observable } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
  selector: 'app-form-regolamenti',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    Ckeditor4WrapperComponent,
    AttachmentsComponent,
    AsyncPipe,
    RequiredAsteriskDirective,
  ],
  templateUrl: './form-regolamenti.component.html',
  styleUrl: './form-regolamenti.component.scss',
})
export class FormRegolamentiComponent implements OnInit {
  form = input.required<FormGroup>();
  tipo_atto = input.required<ListItem>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  id_act = input<number>();

  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  formule$!: Observable<DefaultField[]>;
  sottotipo$: Observable<ListItem[]>;

  sottoscrivente$: Observable<ListItem[]>;
  constructor() {
    this.sottotipo$ = this.#store.select(selectSottotipo);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.formule$ = this.#store.select(selectFormule);
  }

  get sottotipo() {
    return this.form().get('sottotipo')?.value;
  }

  readonly isActDisabled = computed(() => {
    console.log(this.id_act());
    return this.id_act() != null;
  });

  ngOnInit() {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    if (this.sottotipo) {
      this.initFormult(this.sottotipo);
    }
    this.formule$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((formule) => {
      if (formule && formule.length > 0) {
        this.form()
          .get('formula_iniziale')!
          .setValue(formule.find((x) => x.codeField == 'FORMULA_INIZIALE')?.defaultField);
        this.form()
          .get('formula_finale')!
          .setValue(formule.find((x) => x.codeField == 'FORMULA_FINALE')?.defaultField);

        if (!this.form().get('articoli')?.value) {
          this.form()
            .get('articoli')!
            .setValue(formule.find((x) => x.codeField == 'DIVISORE_SEZIONI')?.defaultField);
        }
      }
    });
    this.form()
      .get('sottotipo')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (sottotipo: number): void => {
          this.initFormult(sottotipo);
        },
      });
    this.form()
      .get('data_atto')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (new_date: Date): void => {
          if (this.id_act()) {
            const request: ActCheckNumberDate = {
              idAtto: this.id_act(),
              numAtto: this.form().get('numero_atto')?.value as number,
              dsOggetto: this.form().get('oggetto')?.value,
              dtDataAtto: new_date,
              fkTipoAtto: this.tipo_atto().value as number,
            };

            this.#store.dispatch(GestioneAttoActions.checkActDateIsValid({ act_date_valid: false }));
            this.#store.dispatch(GestioneAttoActions.checkActDate({ atto_request: request }));
          }
        },
      });
  }

  initFormult(sottotipo: number) {
    this.#store.dispatch(GestioneAttoActions.getFormule({ filter: { idtipoAtto: this.tipo_atto().value as number, idSottotipo: sottotipo } }));
  }
}
