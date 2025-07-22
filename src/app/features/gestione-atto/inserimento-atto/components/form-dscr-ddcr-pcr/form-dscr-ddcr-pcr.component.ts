import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectAtto_integrale, selectAzione, selectFormule, selectMateria, selectPrefisso_strutture, selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { combineLatest, Observable, withLatestFrom } from 'rxjs';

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
  id_act = input<number>();

  readonly #destroyRef = inject(DestroyRef);
  readonly #store = inject(Store);

  integrale$: Observable<ListItem[]>;
  materia$: Observable<ListItem[]>;
  strutture$: Observable<ListItem[]>;
  formule$!: Observable<DefaultField[]>;
  azione$: Observable<DefaultField | undefined>;

  prefisso_strutture: ListItem[] = [];
  strutture: ListItem[] = [];

  constructor() {
    this.integrale$ = this.#store.select(selectAtto_integrale);
    this.materia$ = this.#store.select(selectMateria);
    this.strutture$ = this.#store.select(selectStrutture);
    this.azione$ = this.#store.select(selectAzione);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getAttoIntegrale());
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getPrefissoStrutture());
    this.#store.dispatch(GestioneAttoActions.getStrutture({ tipoAtto: this.tipo_atto()?.value as number }));
    this.#store.dispatch(GestioneAttoActions.getFormule({ filter: { idtipoAtto: this.tipo_atto().value as number } }));
    this.#store.dispatch(GestioneAttoActions.getAzione({ filter: { idtipoAtto: this.tipo_atto().value as number, codeFiled: 'AZIONE' } }));

    this.form()
      .get('atto_integrale')
      ?.valueChanges.pipe(withLatestFrom(this.azione$), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([atto_integrale_value, azione]) => {
          if (atto_integrale_value === 'S') {
            const soggetto_adottante = this.form().get('soggetto_adottante');
            this.form().addControl('materia', new FormControl<number | undefined>(undefined, { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('note_trasparenza', new FormControl<string | null>(null));
            this.form().addControl('art_23', new FormControl<boolean>(false));
            this.form().addControl('art_26', new FormControl<boolean>(false));
            this.form().addControl(
              'dirigente',
              new FormControl<string | null>(soggetto_adottante?.value, { nonNullable: true, validators: [Validators.required] }),
            );
            this.form().addControl('premessa', new FormControl<string | null>(null));
            this.form().addControl('azione', new FormControl<string | null>({ value: azione?.defaultField ?? null, disabled: true }));
            this.form().addControl('dispositivo', new FormControl<string | null>(null));
            this.form().addControl('dsSottoscrivente', new FormControl<number | null>(null, { nonNullable: true, validators: [Validators.required] }));
            this.form().addControl('ndr', new FormControl<string | null>(null));
          } else {
            ['materia', 'note_trasparenza', 'art_23', 'art_26', 'dirigente', 'premessa', 'azione', 'dispositivo', 'dsSottoscrivente', 'ndr'].forEach((field) =>
              this.form().removeControl(field),
            );
          }
        },
      });

    this.form()
      .get('soggetto_adottante')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (soggetto_adottante: string) => {
          this.updateDirigente(soggetto_adottante);
        },
      });

    this.strutture$.pipe(withLatestFrom(this.#store.select(selectFormule)), takeUntilDestroyed(this.#destroyRef)).subscribe({
      next: ([strutture, formule]) => {
        if (strutture?.length) {
          this.strutture = strutture;

          const struttura_field = this.form().get('struttura_ente_autore_code');
          const struttura_default = formule?.find((x) => x.codeField == 'IDSTRUTTURA_DEFAULT');
          if (struttura_default) {
            struttura_field?.setValue(struttura_default?.defaultField);
          }
        }
      },
    });

    combineLatest<[ListItem[], DefaultField[]]>([this.#store.select(selectPrefisso_strutture), this.#store.select(selectFormule)])
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([prefisso_strutture, formule]) => {
          if (prefisso_strutture && prefisso_strutture.length) {
            this.prefisso_strutture = prefisso_strutture;
            if (formule && formule.length) {
              const soggetto_adottante = this.form().get('soggetto_adottante');
              const formula = formule.find((x) => x.codeField == 'SOGGETTOADOTTANTE');

              if (!soggetto_adottante?.value && formula?.defaultField) {
                soggetto_adottante!.setValue(formula.defaultField);
              }

              const struttura_default = formule?.find((x) => x.codeField == 'IDSTRUTTURA_DEFAULT');
              if (struttura_default && struttura_default.defaultField && this.strutture.some((x) => x.value === struttura_default?.defaultField)) {
                this.form().get('struttura_ente_autore_code')?.setValue(struttura_default?.defaultField);
              }
            }
          }
        },
      });
  }

  get isIntegrale() {
    return this.form().get('atto_integrale')?.value === 'S';
  }

  private updateDirigente(soggetto_adottante: string): void {
    const dirigente_field = this.form().get('dirigente');
    dirigente_field?.setValue(soggetto_adottante);
  }
}
