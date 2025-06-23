import { FormControl } from '@angular/forms';

export type RifiutaAttoForm = {
  email: FormControl<string>;
  body: FormControl<string>;
};
