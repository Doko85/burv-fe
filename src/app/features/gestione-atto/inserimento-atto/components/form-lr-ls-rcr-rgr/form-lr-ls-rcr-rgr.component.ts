import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectSottoscrivente } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { AsyncPipe } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * LEGGI_REGIONALI, LEGGI_REGIONALI_STATUTARIE, REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
  selector: 'app-form-lr-ls-rcr-rgr',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, Ckeditor4WrapperComponent, AttachmentsComponent, AsyncPipe],
  templateUrl: './form-lr-ls-rcr-rgr.component.html',
  styleUrl: './form-lr-ls-rcr-rgr.component.scss',
})
export class FormLrLsRcrRgrComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  readonly #store = inject(Store);

  sottoscrivente$: Observable<ListItem[]>;
  constructor() {
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
  }

  ngOnInit() {
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
  }
}
