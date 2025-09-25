import { RifiutaAttoSimpleForm } from '@features/gestione-atto/models/rifiuta-atto-simple-form-type';
import { RifiutaAttoSimple } from '@models/types/rifiuta-atto-simple';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectActionExecuted } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-rifiuta-atto-simple',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './rifiuta-atto-simple.component.html',
  styleUrl: './rifiuta-atto-simple.component.scss',
})
export class RifiutaAttoSimpleComponent implements AfterViewInit {
  acts_ids = input.required<number[]>();

  readonly dialogRef = inject(DynamicDialogRef);
  readonly #destroyRef = inject(DestroyRef);
  readonly store = inject(Store);

  form!: FormGroup<RifiutaAttoSimpleForm>;

  ngAfterViewInit(): void {
    this.store
      .select(selectActionExecuted)
      .pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (actionExecuted): void => {
          if (actionExecuted) {
            this.dialogRef.close();
          }
        },
      });
  }

  initForm() {
    this.form = new FormGroup<RifiutaAttoSimpleForm>({
      motivo_rifiuto: new FormControl<string | null>(null, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  confermaRifiuto() {
    const request: RifiutaAttoSimple = {
      act_ids: this.acts_ids(),
      reason: this.form?.get('motivo_rifiuto')?.getRawValue(),
    };

    this.store.dispatch(AttoActions.rejectActsAsync({ request }));

    this.dialogRef.close();
  }
}
