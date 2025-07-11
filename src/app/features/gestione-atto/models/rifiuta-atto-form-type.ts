import { FormControl } from '@angular/forms';

export type RifiutaAttoForm = {
  email: FormControl<string>;
  motivo_rifiuto: FormControl<string | null>;
};
