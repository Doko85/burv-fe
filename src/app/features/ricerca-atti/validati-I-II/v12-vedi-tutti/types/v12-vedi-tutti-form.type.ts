import { FormControl } from '@angular/forms';

export type V12VediTuttiForm = {
  filter_idAtto: FormControl<number | null>;
  filter_tipologia: FormControl<number | null>;
  filter_stato: FormControl<number | null>;
  filter_oggetto: FormControl<string | null>;
  filter_dataAtto: FormControl<Date | null>;
  filter_dataInvioAtto: FormControl<Date | null>;
  filter_idStruttura: FormControl<number | null>;
  filter_numAtto: FormControl<number | null>;
};
