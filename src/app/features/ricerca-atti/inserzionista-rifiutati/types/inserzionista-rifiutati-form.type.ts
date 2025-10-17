import { FormControl } from '@angular/forms';

export type InserzionistaRifiutatiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  numAtto?: FormControl<number | null>;
  dataAttoDa: FormControl<Date | null>;
  dataAttoA: FormControl<Date | null>;
};
