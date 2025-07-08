import { RifiutaAttoForm } from '@features/gestione-atto/models/rifiuta-atto-form-type';
import { selectRifiuta_atto } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectActionExecuted } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, ElementRef, inject, input, ViewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-rifiuta-atto',
  imports: [ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './rifiuta-atto.component.html',
  styleUrl: './rifiuta-atto.component.scss',
})
export class RifiutaAttoComponent implements AfterViewInit {
  @ViewChild('contenitoreHtml') contenitoreHtml!: ElementRef;
  id_atto = input.required<number>();

  readonly dialogRef = inject(DynamicDialogRef);
  readonly sanitizer = inject(DomSanitizer);
  readonly #destroyRef = inject(DestroyRef);
  readonly store = inject(Store);

  form!: FormGroup<RifiutaAttoForm>;
  rifiuta_atto!: RifiutaAtto;

  htmlSanificato!: SafeHtml;

  ngAfterViewInit(): void {
    this.store
      .select(selectRifiuta_atto)
      .pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (rifiuta_atto): void => {
          if (rifiuta_atto) {
            this.rifiuta_atto = rifiuta_atto;
            this.htmlSanificato = this.sanitizer.bypassSecurityTrustHtml(this.rifiuta_atto.body);
            this.initForm();
          }
        },
      });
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
    this.store.dispatch(GestioneAttoActions.getRifiutaAtto({ id_atto: this.id_atto() }));
  }

  initForm() {
    this.form = new FormGroup<RifiutaAttoForm>({
      email: new FormControl<string>(this.rifiuta_atto.email, { nonNullable: true, validators: [Validators.required] }),
      motivo_rifiuto: new FormControl<string | null>(null, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  confermaRifiuto() {
    const request: RifiutaAtto = {
      ...this.rifiuta_atto,
      ...{ email: this.form?.get('email')?.getRawValue() },
      ...{ motivo_rifiuto: this.form?.get('motivo_rifiuto')?.getRawValue() },
      ...{ body: this.getHtmlFinale() },
    };

    console.log(request);

    this.store.dispatch(AttoActions.rejectAct({ reject_act: request }));

    this.dialogRef.close();
  }

  updateAnteprimaMail() {
    const el = document.getElementById('motivazione-rifiuto');
    if (el) {
      el.innerText = this.form?.get('motivo_rifiuto')?.getRawValue();
    }
  }

  getHtmlFinale(): string {
    return this.contenitoreHtml.nativeElement.innerHTML;
  }
}
