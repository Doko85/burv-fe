import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectEntiAutocomplete } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { Component, DestroyRef, forwardRef, inject, input } from '@angular/core';
import { output } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { SelectItem, SelectItemGroup } from 'primeng/api';
import { AutoCompleteCompleteEvent, AutoCompleteModule, AutoCompleteSelectEvent } from 'primeng/autocomplete';
import { filter, Observable, switchMap, take } from 'rxjs';

function toGroups(dict: Record<string, ListItem[]> | null): SelectItemGroup<ListItem>[] {
  if (!dict) return [];
  const out: SelectItemGroup<ListItem>[] = [];
  for (const [label, arr] of Object.entries(dict)) {
    if (!arr?.length) continue;
    const items = arr.slice(0, 200).map((v) => ({ value: v.code, label: v.description, grouped: v.grouped }) as SelectItem<ListItem>);
    out.push({ label, items });
  }
  return out;
}

@Component({
  selector: 'app-ente-autocomplete',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, AutoCompleteModule],
  templateUrl: './ente-autocomplete.component.html',
  styleUrl: './ente-autocomplete.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => EnteAutocompleteComponent),
      multi: true,
    },
  ],
})
export class EnteAutocompleteComponent implements ControlValueAccessor {
  // === INPUTS ===
  context = input.required<string>(); // es: 'ente_inserzionista_code' | 'ente_autore_code'

  // === OUTPUTS (opzionali, usali se ti servono) ===
  selectedItem = output<ListItem | null>(); // emette l'oggetto logico selezionato

  // === Store & lifecycle ===
  private readonly store = inject(Store);
  private readonly destroyRef = inject(DestroyRef);

  suggestions$: Observable<Record<string, ListItem[]>> = toObservable(this.context).pipe(switchMap((ctx) => this.store.select(selectEntiAutocomplete(ctx))));

  suggestions: SelectItemGroup<ListItem>[] = [];

  // === CVA state ===
  value: string | null = null; // codice selezionato (bound al FormControl)
  displayValue: SelectItem<ListItem> | null = null; // label/oggetto per la UI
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
      AttoActions.getEntiAutocomplete({
        context: ctx,
        query: String(code),
        filterOnlyCode: true,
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
  onValueChange(item: SelectItem<ListItem> | null): void {
    if (item?.value) {
      const code = item.value.code ?? null; // safety
      this.value = code;
      this.displayValue = item;

      // Notifica al FormControl
      this.onChange(code);

      // Output opzionali
      this.selectedItem.emit(item.value);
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
      this.selectedItem.emit(item?.value ?? {});
      if (item) {
        this.selectedItem.emit(item.value);
      }
    } else {
      this.value = null;
      this.displayValue = null;
      this.onChange(null);
      this.selectedItem.emit(null);
    }
    this.onTouched();
  }

  searchEnti(event: AutoCompleteCompleteEvent): void {
    this.store.dispatch(
      AttoActions.getEntiAutocomplete({
        context: this.context(),
        query: event.query,
      }),
    );
  }

  // ===== helpers =====
  private findItemByValue(code: string): SelectItem<ListItem> | null {
    for (const g of this.suggestions) {
      const f = g.items?.find((i) => i.value === code);
      if (f) return f;
    }
    return null;
  }
}
