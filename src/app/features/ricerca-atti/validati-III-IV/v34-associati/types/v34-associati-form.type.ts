import { FormControl } from '@angular/forms';

export type V34AssociatiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  idEnteInserzionista: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  dataInvioAtto: FormControl<Date | null>;
  numAtto: FormControl<number | null>;
};
