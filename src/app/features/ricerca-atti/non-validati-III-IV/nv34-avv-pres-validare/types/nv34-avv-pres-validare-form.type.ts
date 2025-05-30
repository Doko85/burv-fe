import { FormControl } from '@angular/forms';

export type NV34AvvPresValidareForm = {
  filter_idAtto: FormControl<number | null>;
  filter_numAtto: FormControl<number | null>;
  filter_dataAtto: FormControl<Date | null>;
};
