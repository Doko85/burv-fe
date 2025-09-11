import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function atLeastOneSibling(otherName: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control.parent;
    if (!parent) return null;

    const other = parent.get(otherName);
    if (!other) return null;

    const isEmpty = (v: unknown) => v == null || (typeof v === 'string' && v.trim() === '');

    return isEmpty(control.value) && isEmpty(other.value) ? { atLeastOne: true } : null;
  };
}
