import { AttachmentsComponent } from '@components/form/attachments/attachments.component';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectFormula_finale, selectFormula_iniziale, selectSottoscrivente } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { RequiredAsteriskDirective } from '@providers/directives/required-asterisk.directive';

import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { filter, Observable, take } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * LEGGI_REGIONALI, LEGGI_REGIONALI_STATUTARIE, REGOLAMENTI_DELLA_GIUNTA_REGIONALE, REGOLAMENTI_DEL_CONSIGLIO_REGIONALE
 **/

@Component({
  selector: 'app-form-lr-ls-rcr-rgr',
  imports: [
    ReactiveFormsModule,
    ResetFieldComponent,
    Ckeditor4WrapperComponent,
    Ckeditor4WrapperComponent,
    AttachmentsComponent,
    AsyncPipe,
    RequiredAsteriskDirective,
  ],
  templateUrl: './form-lr-ls-rcr-rgr.component.html',
  styleUrl: './form-lr-ls-rcr-rgr.component.scss',
})
export class FormLrLsRcrRgrComponent implements OnInit {
  form = input.required<FormGroup>();
  tipo_atto = input.required<ListItem>();
  fieldsToReset = input.required<string[]>();
  resetField = output<ResetFieldEvent>();
  readonly #store = inject(Store);
  readonly #destroyRef = inject(DestroyRef);

  formulaIniziale$!: Observable<string | undefined>;
  formulaFinale$!: Observable<string | undefined>;

  sottoscrivente$: Observable<ListItem[]>;
  constructor() {
    this.sottoscrivente$ = this.#store.select(selectSottoscrivente);
    this.formulaIniziale$ = this.#store.select(selectFormula_iniziale);
    this.formulaFinale$ = this.#store.select(selectFormula_finale);
  }

  ngOnInit() {
    this.#store.dispatch(GestioneAttoActions.getSottoscrivente());
    this.#store.dispatch(GestioneAttoActions.getFormulaIniziale({ tipoAtto: this.tipo_atto().value as number }));
    this.#store.dispatch(GestioneAttoActions.getFormulaFinale({ tipoAtto: this.tipo_atto().value as number }));
    this.formulaIniziale$
      .pipe(
        filter((val): val is string => !!val),
        take(1),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((formula) => {
        this.form().get('formula_iniziale')!.setValue(formula);
      });
    this.formulaFinale$
      .pipe(
        filter((val): val is string => !!val),
        take(1),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe((formula) => {
        this.form().get('formula_finale')!.setValue(formula);
      });
  }
}
