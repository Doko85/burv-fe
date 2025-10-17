import { FormControl } from '@angular/forms';

export type NV34ValidareP4Form = {
  idAtto: FormControl<number | null>;
  idEnteInserzionista: FormControl<number | null>;
  numAtto: FormControl<number | null>;
  dataAttoDa: FormControl<Date | null>;
  dataAttoA: FormControl<Date | null>;
};
