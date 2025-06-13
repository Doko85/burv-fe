import { FormControl } from '@angular/forms';

export type InserzionistaVediTuttiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  stato: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  struttura: FormControl<number | null>;
  numAtto: FormControl<number | null>;
};
