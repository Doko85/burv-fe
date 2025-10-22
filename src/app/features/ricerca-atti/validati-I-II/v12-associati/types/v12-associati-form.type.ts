import { FormControl } from '@angular/forms';

export type V12AssociatiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  idStruttura: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAttoDa: FormControl<Date | null>;
  dataAttoA: FormControl<Date | null>;
  dataInvioAttoDa: FormControl<Date | null>;
  dataInvioAttoA: FormControl<Date | null>;
  numAtto: FormControl<number | null>;
};
