import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectFormule, selectSottotipo } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-ecar',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent, RequiredAsteriskDirective],
  templateUrl: './form-ecar.component.html',
  styleUrl: './form-ecar.component.scss',
})
export class FormEcarComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  tipo_atto = input.required<ListItem>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();
  id_act = input<number>();

  readonly #destroyRef = inject(DestroyRef);
  readonly #store = inject(Store);

  sottotipo$: Observable<ListItem[]>;

  constructor() {
    this.sottotipo$ = this.#store.select(selectSottotipo);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getSottotipo({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getFormule({ filter: { idtipoAtto: this.tipo_atto().value as number } }));
    this.#store
      .select(selectFormule)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (formule) => {
          if (formule?.length) {
            const formula_iniziale_field = this.form().get('formula_iniziale');
            if (!formula_iniziale_field?.value) {
              const formula_iniziale = formule.find((f) => f.codeField === 'FORMULA_INIZIALE')?.defaultField;
              formula_iniziale_field?.setValue(formula_iniziale);
            }
          }
        },
      });
  }
}
