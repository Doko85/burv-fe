import { FormControl } from '@angular/forms';

export type BollettinoHistoryForm = {
  utente: FormControl<string | null>;
  operazione: FormControl<string | null>;
  dataOperazione: FormControl<Date | null>;
};
