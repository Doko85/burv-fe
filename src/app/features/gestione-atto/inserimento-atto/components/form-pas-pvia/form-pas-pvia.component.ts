import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { FileItem } from '@components/form/attachments/models/file';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { CodiceFatturazione } from '@features/gestione-atto/models/codice-fatturazione.type';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectCodice_fatturazione, selectSottoscrivente } from '@features/gestione-atto/store';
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
  tipo_atto = input.required<ListItem>();

  selectedFatt?: CodiceFatturazione;

  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  sottoscrivente$: Observable<ListItem[]>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;
  codice_fatturazione?: CodiceFatturazione[];

  constructor() {
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione({ idTipologiaAtto: this.tipo_atto().value as number }));

    this.codice_fatturazione$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe((prefisso_strutture) => {
      this.codice_fatturazione = prefisso_strutture;
    });

    this.form()
      .get('codice_fatturazione')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (value: number) => {
          if (value != undefined) {
            this.selectedFatt = this.codice_fatturazione?.find((x) => x.id == value);
          }
        },
      });
  }
}
