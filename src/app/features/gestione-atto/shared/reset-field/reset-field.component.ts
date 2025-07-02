import { Component, effect, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ResetFieldEvent } from './reset-field-event.type';

@Component({
  selector: 'app-reset-field',
  imports: [FormsModule],
  template: `
    <div class="form-check">
      <input
        type="checkbox"
        id="initial_formula_reset{{ fieldName() }}"
        [(ngModel)]="value"
        (ngModelChange)="changed.emit({ event: $event, fieldName: fieldName() })" />
      <label for="initial_formula_reset{{ fieldName() }}"><small>Pulisci spazi ed invii multipli</small></label>
    </div>
  `,
})
export class ResetFieldComponent {
  fieldsToReset = input.required<string[]>();
  fieldName = input.required<string>();
  changed = output<ResetFieldEvent>();
  value = model<boolean>(false);

  constructor() {
    effect(() => {
      this.value.set(!!this.fieldsToReset().length && this.fieldsToReset().includes(this.fieldName()));
    });
  }
}
