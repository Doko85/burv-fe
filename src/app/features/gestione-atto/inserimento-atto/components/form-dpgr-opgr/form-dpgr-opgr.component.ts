import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectAtto_integrale, selectAzione, selectMateria, selectSottoscrivente } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Observable, withLatestFrom } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * DECRETO_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE, ORDINANZE_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE
 **/

@Component({
  selector: 'app-form-dpgr-opgr',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, NgTemplateOutlet, AttachmentsComponent, RequiredAsteriskDirective],
  templateUrl: './form-dpgr-opgr.component.html',
  styleUrl: './form-dpgr-opgr.component.scss',
})
export class FormDpgrOpgrComponent implements OnInit {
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

  integrale$: Observable<ListItem[]>;
  materia$: Observable<ListItem[]>;
  sottoscrivente$: Observable<ListItem[]>;
  azione$!: Observable<DefaultField | undefined>;

  constructor() {
    this.integrale$ = this.#store.select(selectAtto_integrale);
    this.materia$ = this.#store.select(selectMateria);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.azione$ = this.#store.select(selectAzione);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getAttoIntegrale());
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getAzione({ filter: { idtipoAtto: this.tipo_atto().value as number, codeFiled: 'AZIONE' } }));

    this.form()
      .get('atto_integrale')
      ?.valueChanges.pipe(withLatestFrom(this.azione$), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([value, azione]) => {
          if (value === 'S') {
            this.form().addControl('dirigente', new FormControl<string>('Il Presidente', { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('azione', new FormControl<string>({ value: azione?.defaultField ?? '', disabled: true }, { nonNullable: true }));
            this.form().addControl('ndr', new FormControl<string | null>(null));
            this.form().addControl('note_trasparenza', new FormControl<string | null>(null));
            this.form().addControl('art_23', new FormControl<boolean>(false));
            this.form().addControl('art_26', new FormControl<boolean>(false));
            this.form().addControl('premessa', new FormControl<string | null>(null));
            this.form().addControl('dispositivo', new FormControl<string | null>(null));
          } else {
            ['ndr', 'dirigente', 'azione', 'premessa', 'dispositivo', 'note_trasparenza', 'art_23', 'art_26'].forEach((field) =>
              this.form().removeControl(field),
            );
          }
        },
      });
  }
}
