import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { Component, forwardRef, inject, input, OnChanges, OnInit, output, SimpleChanges } from '@angular/core';
import { ControlValueAccessor, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

import { SelectItem, SelectItemGroup } from 'primeng/api';
import { AutoCompleteCompleteEvent, AutoCompleteModule, AutoCompleteSelectEvent } from 'primeng/autocomplete';

function transformDictionaryToSelectItemGroup(dictionary: Record<string, ListItem[]> | null): SelectItemGroup<ListItem>[] {
  return dictionary
    ? Object.entries(dictionary).reduce((acc, [key, value]) => {
        let items = [...value].map((item) => ({ value: item.code, label: item.description, grouped: item.grouped }) as SelectItem<ListItem>);

        if (items.length > 200) {
          items = items.slice(0, 200);
        }

        if (!items.length) {
          return acc;
        }

        return [...acc, { label: key, items }];
      }, new Array<SelectItemGroup<ListItem>>())
    : [];
}

@Component({
  selector: 'app-ente-inserzionista-autocomplete',
  imports: [AutoCompleteModule, FormsModule, ReactiveFormsModule],
  templateUrl: './ente-inserzionista-autocomplete.component.html',
  styleUrl: './ente-inserzionista-autocomplete.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => EnteInserzionistaAutocompleteComponent),
      multi: true,
    },
  ],
})
export class EnteInserzionistaAutocompleteComponent implements ControlValueAccessor, OnInit, OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['defaultValue'] &&
      changes['defaultValue'].currentValue &&
      changes['defaultValue'].currentValue.value != changes['defaultValue'].previousValue?.value
    ) {
      console.log(this.defaultValue, changes['defaultValue']);
      this.setEnteDefault();
    }
  }
  ngOnInit(): void {
    this.setEnteDefault();
  }
  suggestions = input.required<SelectItemGroup<ListItem>[], Record<string, ListItem[]> | null>({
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
  displayValue: SelectItem<ListItem> | null = null; // Oggetto completo per mostrare la label nell'input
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

  setEnteDefault() {
    const defaultEnte = this.defaultValue();
    if (defaultEnte) {
      // Lancia subito la ricerca per popolare suggestions
      this.store.dispatch(
        GestioneAttoActions.getAllEntiInserzionista({
          query: defaultEnte.value as string,
          filterOnlyCode: true,
          type_ente: defaultEnte.grouped ? parseInt(defaultEnte.grouped) : undefined,
        }),
      );

      // Aspetta che suggestions venga popolato e seleziona il valore
      const interval = setInterval(() => {
        const found = this.findItemByValue(defaultEnte.value as string);
        if (found) {
          this.displayValue = found;
          this.value = defaultEnte.value as string;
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
      // Imposta il valore del form control con il codice dell'ente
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
      // Imposta il valore del form control con il codice dell'ente
      this.value = selectedItem.value.value;
      this.displayValue = this.findItemByValue(selectedItem.value.value);
      this.selectedItem.emit(selectedItem.value ?? null);
    } else {
      this.value = null;
      this.displayValue = null;
      this.selectedItem.emit(selectedItem ?? null);
    }
  }

  // Metodo per trovare l'item per valore
  private findItemByValue(searchValue: string): SelectItem<ListItem> | null {
    for (const group of this.suggestions()) {
      if (group.items) {
        const found = group.items.find((item) => item.value === searchValue);
        if (found) {
          return found;
        }
      }
    }
    return null;
  }

  searchEntiInserzionista(event: AutoCompleteCompleteEvent): void {
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: event.query }));
    this.selected.emit(event);
  }
}
