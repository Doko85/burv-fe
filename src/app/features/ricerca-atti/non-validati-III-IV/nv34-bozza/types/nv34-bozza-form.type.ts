import { FormControl } from '@angular/forms';

export type NV34BozzaForm = {
  idAtto: FormControl<number | null>;
  idEnteInserzionista?: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  numAtto?: FormControl<number | null>;
  dataAttoDa?: FormControl<Date | null>;
  dataAttoA?: FormControl<Date | null>;
};
