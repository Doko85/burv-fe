import { FormControl } from '@angular/forms';

export type InserzionistaInviatiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  numAtto?: FormControl<number | null>;
  dataAtto?: FormControl<Date | null>;
};
