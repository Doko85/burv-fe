import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import {
  selectCodice_fatturazione,
  selectEstratto_concorso,
  selectSottoscrivente,
  selectTipo_concorso,
  selectTipo_pagamento,
} from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { AsyncPipe } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-form-concorsi',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, AsyncPipe, AttachmentsComponent],
  templateUrl: './form-concorsi.component.html',
  styleUrl: './form-concorsi.component.scss',
})
export class FormConcorsiComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();

  readonly #store = inject(Store);

  tipo_concorso$: Observable<ListItem[]>;
  codice_fatturazione$?: Observable<ListItem[]>;
  tipo_pagamento$?: Observable<ListItem[]>;
  sottoscrivente$: Observable<ListItem[]>;
  estratto_concorso$: Observable<ListItem[]>;

  splitPayment: ListItem[] = [
    { value: true, text: 'Si' },
    { value: false, text: 'No' },
  ];

  constructor() {
    this.tipo_concorso$ = this.#store.select(selectTipo_concorso);
    this.codice_fatturazione$ = this.#store.select(selectCodice_fatturazione);
    this.tipo_pagamento$ = this.#store.select(selectTipo_pagamento);
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.estratto_concorso$ = this.#store.select(selectEstratto_concorso);
  }

  ngOnInit(): void {
    this.#store.dispatch(GestioneAttoActions.getTipoConcorso());
    this.#store.dispatch(GestioneAttoActions.getTipoPagamento());
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getCodiceFatturazione());
    this.#store.dispatch(GestioneAttoActions.getEstrattoConcorso());
  }

  get showCodUfficio() {
    return this.form().get('codice_fatturazione')?.value == -1;
  }
  get concorsoType() {
    return this.form().get('tipo_Concorso')?.value;
  }
}
