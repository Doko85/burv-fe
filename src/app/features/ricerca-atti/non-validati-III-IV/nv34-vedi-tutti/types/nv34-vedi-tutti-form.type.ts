import { FormControl } from '@angular/forms';

export type NV34VediTuttiForm = {
  filter_idAtto: FormControl<number | null>;
  filter_tipologia: FormControl<number | null>;
  filter_idEnteInserzionista: FormControl<number | null>;
  filter_stato: FormControl<number | null>;
  filter_oggetto: FormControl<string | null>;
  filter_dataAtto: FormControl<Date | null>;
  filter_dataInvioAtto: FormControl<Date | null>;
  filter_numAtto: FormControl<number | null>;
};
