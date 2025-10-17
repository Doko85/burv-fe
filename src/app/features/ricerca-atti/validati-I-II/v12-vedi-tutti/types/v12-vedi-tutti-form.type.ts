import { FormControl } from '@angular/forms';

export type V12VediTuttiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  stato: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  dataInvioAtto: FormControl<Date | null>;
  strutturaCode?: FormControl<number | null>;
  numAtto: FormControl<number | null>;
};
