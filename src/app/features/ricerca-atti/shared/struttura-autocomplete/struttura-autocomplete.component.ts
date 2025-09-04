import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { Component, forwardRef, inject, input, OnChanges, OnInit, output, SimpleChanges } from '@angular/core';
import { ControlValueAccessor, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { SelectItem } from 'primeng/api';
import { AutoCompleteCompleteEvent, AutoCompleteModule, AutoCompleteSelectEvent } from 'primeng/autocomplete';

function transformDictionaryToSelectItemGroup(elements: ListItem[] | null): ListItem[] {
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
export class StrutturaAutocompleteComponent implements ControlValueAccessor, OnInit, OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['defaultValue'] &&
      changes['defaultValue'].currentValue &&
      changes['defaultValue'].currentValue.value != changes['defaultValue'].previousValue?.value
    ) {
      this.setDefault();
    }
  }
  ngOnInit(): void {
    this.setDefault();
  }
  suggestions = input.required<ListItem[], ListItem[] | null>({
    transform: transformDictionaryToSelectItemGroup,
  });
  formControlName = input.required<string>();
  form = input<FormGroup>();
  defaultValue = input<ListItem>();
  customHeader = input<boolean>();
  selected = output<AutoCompleteCompleteEvent>();
  selectedItem = output<ListItem>();

  dafaultOneTime?: string = undefined;

  readonly store = inject(Store);

  // Proprietà per ControlValueAccessor
  value: string | null = null; // Valore effettivo del form control (codice dell'ente)
  displayValue: ListItem | null = null; // Oggetto completo per mostrare la label nell'input
  disabled = false;

  // Callback functions per ControlValueAccessor
  private onChange = (value: string | null) => {
    console.log('Value changed:', value);
  };
  private onTouched = () => {
    console.log('Touched');
  };

  // Implementazione ControlValueAccessor
  writeValue(value: string | null): void {
    this.value = value;
    // Trova l'oggetto corrispondente per mostrare la label
    if (value) {
      this.displayValue = this.findItemByValue(value);
    } else {
      this.displayValue = null;
    }
  }

  private findItemByValue(searchValue: string): ListItem | null {
    const item = this.suggestions().find((item) => item.value == searchValue);
    if (item) {
      return item;
    }
    return null;
  }

  setDefault() {
    const defaultStruct = this.defaultValue();
    if (defaultStruct && this.displayValue?.value != defaultStruct.value) {
      // Lancia subito la ricerca per popolare suggestions
      this.store.dispatch(GestioneAttoActions.getStrutture({ filter: defaultStruct.value as string }));

      // Aspetta che suggestions venga popolato e seleziona il valore
      const interval = setInterval(() => {
        const found = this.findItemByValue(defaultStruct.value as string);
        if (found) {
          this.displayValue = found as SelectItem<ListItem>;
          this.value = defaultStruct.value as string;
          clearInterval(interval);
        }
      }, 200);

      // Dopo 5 secondi, smette di cercare (safety timeout)
      setTimeout(() => clearInterval(interval), 5000);
    }
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  // Metodo per gestire il cambio di valore
  onValueChange(selectedItem: SelectItem<ListItem> | null): void {
    if (selectedItem && selectedItem.value) {
      this.value = selectedItem.value.code ?? null;
      this.displayValue = selectedItem;
      this.onChange(selectedItem.value.code ?? null);
    } else {
      this.value = null;
      this.displayValue = null;
      this.onChange(null);
    }
    this.onTouched();
  }

  onValueSelected(selectedItem: AutoCompleteSelectEvent): void {
    if (selectedItem && selectedItem.value) {
      this.value = selectedItem.value.value;
      this.displayValue = selectedItem.value;
      this.selectedItem.emit(selectedItem.value ?? null);
    } else {
      this.value = null;
      this.displayValue = null;
      this.selectedItem.emit(selectedItem ?? null);
    }
  }

  searchStrutture(event: AutoCompleteCompleteEvent): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({ filter: event.query }));
    this.selected.emit(event);
  }
}
