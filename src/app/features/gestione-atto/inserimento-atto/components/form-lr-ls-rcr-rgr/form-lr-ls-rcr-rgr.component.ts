import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectFormule, selectSottoscrivente } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * LEGGI_REGIONALI, LEGGI_REGIONALI_STATUTARIE, REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
  selector: 'app-form-lr-ls-rcr-rgr',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    Ckeditor4WrapperComponent,
    AttachmentsComponent,
    AsyncPipe,
    RequiredAsteriskDirective,
  ],
  templateUrl: './form-lr-ls-rcr-rgr.component.html',
  styleUrl: './form-lr-ls-rcr-rgr.component.scss',
})
export class FormLrLsRcrRgrComponent implements OnInit {
  form = input.required<FormGroup>();
  tipo_atto = input.required<ListItem>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();

  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  formule$!: Observable<DefaultField[]>;

  sottoscrivente$: Observable<ListItem[]>;
  constructor() {
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.formule$ = this.#store.select(selectFormule);
  }

  ngOnInit() {
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getFormule({ tipoAtto: this.tipo_atto().value as number }));
    this.formule$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((formule) => {
      if (formule && formule.length > 0) {
        if (!this.form().get('formula_iniziale')?.value) {
          this.form()
            .get('formula_iniziale')!
            .setValue(formule.find((x) => x.codeField == 'FORMULA_INIZIALE')?.defaultField);
        }
        if (!this.form().get('formula_finale')?.value) {
          this.form()
            .get('formula_finale')!
            .setValue(formule.find((x) => x.codeField == 'FORMULA_FINALE')?.defaultField);
        }
      }
    });
  }
}
