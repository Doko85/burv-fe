import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';

import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/**
 * This component is for the unique form for the following types
 * LEGGI_REGIONALI, LEGGI_REGIONALI_STATUTARIE, REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
  selector: 'app-form-lr-ls-rcr-rgr',
  imports: [ReactiveFormsModule, ResetFieldComponent, Ckeditor4WrapperComponent, Ckeditor4WrapperComponent],
  templateUrl: './form-lr-ls-rcr-rgr.component.html',
  styleUrl: './form-lr-ls-rcr-rgr.component.scss',
})
export class FormLrLsRcrRgrComponent {
  form = input.required<FormGroup>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
}
