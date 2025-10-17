import { FormControl } from '@angular/forms';

export type NV34AvvPresValidareForm = {
  idAtto: FormControl<number | null>;
  numAtto: FormControl<number | null>;
  dataAttoDa: FormControl<Date | null>;
  dataAttoA: FormControl<Date | null>;
};
