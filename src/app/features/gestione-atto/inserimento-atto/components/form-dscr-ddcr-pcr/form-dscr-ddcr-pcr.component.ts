import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectAtto_integrale, selectFormule, selectMateria, selectPrefisso_strutture, selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-dscr-ddcr-pcr',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent, RequiredAsteriskDirective],
  templateUrl: './form-dscr-ddcr-pcr.component.html',
  styleUrl: './form-dscr-ddcr-pcr.component.scss',
})
export class FormDscrDdcrPcrComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  fileItems = input<FileItem[]>([]);
  filesChanged = output<FileItem[]>();
  tipo_atto = input.required<ListItem>();
  wordcountConfigOggetto = input.required<Partial<WordCountConfig> | undefined>();

  readonly #destroyRef = inject(DestroyRef);
  readonly #store = inject(Store);

  integrale$: Observable<ListItem[]>;
  materia$: Observable<ListItem[]>;
  prefisso_strutture$: Observable<ListItem[]>;
  prefisso_strutture: ListItem[] = [];
  strutture$: Observable<ListItem[]>;
  azione!: DefaultField | undefined;
  formule$!: Observable<DefaultField[]>;

  constructor() {
    this.integrale$ = this.#store.select(selectAtto_integrale);
    this.materia$ = this.#store.select(selectMateria);
    this.prefisso_strutture$ = this.#store.select(selectPrefisso_strutture);
    this.strutture$ = this.#store.select(selectStrutture);
    this.formule$ = this.#store.select(selectFormule);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getAttoIntegrale());
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getPrefissoStrutture());
    this.#store.dispatch(GestioneAttoActions.getStrutture({ tipoAtto: this.tipo_atto()?.value as number }));

    this.#store.dispatch(GestioneAttoActions.getFormule({ tipoAtto: this.tipo_atto().value as number }));
    this.formule$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((formule) => {
      if (formule && formule.length > 0) {
        if (!this.form().get('soggetto_adottante')?.value && formule.findIndex((x) => x.codeField == 'SOGGETTOADOTTANTE') > -1) {
          this.form()
            .get('soggetto_adottante')!
            .setValue(formule.find((x) => x.codeField == 'SOGGETTOADOTTANTE')?.defaultField);
        }
        if (!this.azione && formule.findIndex((x) => x.codeField == 'AZIONE') > -1) {
          this.azione = formule.find((x) => x.codeField == 'AZIONE');
        }
      }
    });

    this.form()
      .get('atto_integrale')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (value: string) => {
          if (value === 'S') {
            this.form().addControl('materia', new FormControl<number | undefined>(undefined, { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('note_trasparenza', new FormControl<string | null>(null));
            this.form().addControl('art_23', new FormControl<boolean>(false));
            this.form().addControl('art_26', new FormControl<boolean>(false));
            this.form().addControl('dirigente', new FormControl<string | null>(null, { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('premessa', new FormControl<string | null>(null));
            this.form().addControl('azione', new FormControl<string | null>(null));
            this.form().addControl('dispositivo', new FormControl<string | null>(null));
            this.form().addControl('dsSottoscrivente', new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('ndr', new FormControl<string | null>(null));
            if (this.form().get('soggetto_adottante')) {
              this.updateDirigente(this.form().get('soggetto_adottante')?.value);
            }
          } else {
            ['materia', 'note_trasparenza', 'art_23', 'art_26', 'dirigente', 'premessa', 'azione', 'dispositivo', 'dsSottoscrivente', 'ndr'].forEach((field) =>
              this.form().removeControl(field),
            );
          }
        },
      });

    this.prefisso_strutture$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((prefisso_strutture) => {
      this.prefisso_strutture = prefisso_strutture;
    });

    this.form()
      .get('soggetto_adottante')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (sogg: string) => {
          this.updateDirigente(sogg);
        },
      });

    if (this.form().get('soggetto_adottante')) {
      this.updateDirigente(this.form().get('soggetto_adottante')?.value);
    }
  }

  private updateDirigente(sogg: string) {
    if (sogg) {
      // const newValue = this.prefisso_strutture?.find((x) => x.value == sogg)?.description;
      // if (newValue) {
      this.form().get('dirigente')?.setValue(sogg);
      // }
    }
  }

  get isIntegrale() {
    return this.form().get('atto_integrale')?.value === 'S';
  }
}
