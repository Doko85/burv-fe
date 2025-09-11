import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectStruttureAutocomplete } from '@store/selectors/atto.selector';

import { Component, DestroyRef, forwardRef, inject, input, output } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { AutoCompleteCompleteEvent, AutoCompleteModule, AutoCompleteSelectEvent } from 'primeng/autocomplete';
import { filter, Observable, switchMap, take } from 'rxjs';

function toGroups(elements: ListItem[] | null): ListItem[] {
  return elements ?? [];
}

@Component({
  selector: 'app-struttura-autocomplete',
  imports: [AutoCompleteModule, FormsModule, ReactiveFormsModule],
  templateUrl: './struttura-autocomplete.component.html',
  styleUrl: './struttura-autocomplete.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => StrutturaAutocompleteComponent),
      multi: true,
    },
  ],
})
export class StrutturaAutocompleteComponent implements ControlValueAccessor {
  // === INPUTS ===
  context = input.required<string>(); // es: 'ente_inserzionista_code' | 'ente_autore_code'

  // === OUTPUTS (opzionali, usali se ti servono) ===
  selectedItem = output<ListItem | null>(); // emette l'oggetto logico selezionato

  // === Store & lifecycle ===
  private readonly store = inject(Store);
  private readonly destroyRef = inject(DestroyRef);

  suggestions$: Observable<ListItem[]> = toObservable(this.context).pipe(switchMap((ctx) => this.store.select(selectStruttureAutocomplete(ctx))));

  suggestions: ListItem[] = [];

  // === CVA state ===
  value: string | null = null; // codice selezionato (bound al FormControl)
  displayValue: ListItem | null = null; // label/oggetto per la UI
  disabled = false;

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  private onChange: (v: string | null) => void = () => {};
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  private onTouched: () => void = () => {};

  constructor() {
    // Mantieni la lista trasformata per il rendering
    this.suggestions$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((dict) => (this.suggestions = toGroups(dict)));
  }

  // ===== CVA =====
  writeValue(code: string | null): void {
    this.value = code;
    if (!code) {
      this.displayValue = null;
      return;
    }

    // MODIFICA: ho già il codice nel FormControl -> chiedo solo quell'elemento
    const ctx = this.context();
    this.store.dispatch(
      AttoActions.getStruttureAutocomplete({
        context: ctx,
        filter: String(code),
      }),
    );

    // Quando arrivano le suggestions del MIO contesto, imposto la display una volta
    this.suggestions$
      .pipe(
        filter((d) => !!d && Object.keys(d).length > 0),
        take(1),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.displayValue = this.findItemByValue(code);
      });
  }

  registerOnChange(fn: (v: string | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // ===== UI handlers =====
  onValueChange(code: string | null): void {
    if (code) {
      this.value = code;
      this.displayValue = this.findItemByValue(code);

      // Notifica al FormControl
      this.onChange(code);

      // Output opzionali
      this.selectedItem.emit(this.displayValue);
    } else {
      this.value = null;
      this.displayValue = null;
      this.onChange(null);
      this.selectedItem.emit(null);
    }
    this.onTouched();
  }

  onValueSelected(ev: AutoCompleteSelectEvent): void {
    const val = ev?.value;
    if (val) {
      const code = val.value ?? val.code ?? val;
      const item = this.findItemByValue(code);
      this.value = code;
      this.displayValue = item ?? null;

      this.onChange(code);
      this.selectedItem.emit(item);
    } else {
      this.value = null;
      this.displayValue = null;
      this.onChange(null);
      this.selectedItem.emit(null);
    }
    this.onTouched();
  }

  searchStrutture(event: AutoCompleteCompleteEvent): void {
    this.store.dispatch(
      AttoActions.getStruttureAutocomplete({
        context: this.context(),
        filter: event.query,
      }),
    );
  }

  // ===== helpers =====
  private findItemByValue(searchValue: string): ListItem | null {
    const item = this.suggestions.find((item) => item.value == searchValue);
    if (item) {
      return item;
    }
    return null;
  }
}
