import { FormControl } from '@angular/forms';

export type V34VediTuttiForm = {
  filter_idAtto: FormControl<number | null>;
  filter_tipologia: FormControl<number | null>;
  filter_idEnteInserzionista: FormControl<number | null>;
  filter_idStato: FormControl<number | null>;
  filter_oggetto: FormControl<string | null>;
  filter_dataAtto: FormControl<Date | null>;
  filter_dataInvioAtto: FormControl<Date | null>;
  filter_numAtto: FormControl<number | null>;
};
