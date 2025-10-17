import { FormControl } from '@angular/forms';

export type V34VediTuttiForm = {
  idAtto: FormControl<number | null>;
  tipologia: FormControl<number | null>;
  enteInserzionistaCode?: FormControl<number | null>;
  idStato: FormControl<number | null>;
  oggetto: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  dataInvioAtto: FormControl<Date | null>;
  numAtto: FormControl<number | null>;
};
