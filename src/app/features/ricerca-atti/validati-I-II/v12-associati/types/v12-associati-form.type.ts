import { FormControl } from '@angular/forms';

export type V12AssociatiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  idStruttura: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  dataInvioAtto: FormControl<Date | null>;
  numAtto: FormControl<number | null>;
};
