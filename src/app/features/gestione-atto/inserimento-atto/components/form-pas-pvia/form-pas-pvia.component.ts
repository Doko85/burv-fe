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

import { AsyncPipe } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-pas-pvia',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent],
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

  readonly #store = inject(Store);

  sottoscrivente$: Observable<ListItem[]>;
  codice_fatturazione$: Observable<CodiceFatturazione[]>;

  constructor() {
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getMateria());
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione({ idTipologiaAtto: this.tipo_atto().value as number }));
  }
}
