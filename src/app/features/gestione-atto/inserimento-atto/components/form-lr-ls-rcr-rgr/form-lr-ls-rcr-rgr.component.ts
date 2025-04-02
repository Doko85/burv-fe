import { GestioneAttoViewService } from '@features/gestione-atto/services/gestione-atto-view.service';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';

import { Component, inject, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';

/**
 * This component is for the unique form for the following types
 * LEGGI_REGIONALI, LEGGI_REGIONALI_STATUTARIE, REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
 selector: 'app-form-lr-ls-rcr-rgr',
 imports: [ReactiveFormsModule, ResetFieldComponent, CKEditorModule],
 templateUrl: './form-lr-ls-rcr-rgr.component.html',
 styleUrl: './form-lr-ls-rcr-rgr.component.scss',
})
export class FormLrLsRcrRgrComponent {
 form = input.required<FormGroup>();
 fieldsToReset = input.required<string[]>();
 resetField = output<ResetFieldEvent>();

 readonly #viewService = inject(GestioneAttoViewService);

 config = this.#viewService.getConfig();
}
