import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectCodice_fatturazione, selectMateria, selectSottoscrivente, selectTipo_pagamento } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { AsyncPipe } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-atti-enti-vari',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent],
  templateUrl: './form-atti-enti-vari.component.html',
  styleUrl: './form-atti-enti-vari.component.scss',
})
export class FormAttiEntiVariComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();

  readonly #store = inject(Store);

  codice_fatturazione$?: Observable<ListItem[]>;
  tipo_pagamento$?: Observable<ListItem[]>;
  sottoscrivente$: Observable<ListItem[]>;
  materia$: Observable<ListItem[]>;

  splitPayment: ListItem[] = [
    { value: true, text: 'Si' },
    { value: false, text: 'No' },
  ];

  constructor() {
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.materia$ = this.#store.select(selectMateria);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getTipoConcorso());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getMateria());
  }
}
