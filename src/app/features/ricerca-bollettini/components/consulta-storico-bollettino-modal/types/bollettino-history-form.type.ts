import { FormControl } from '@angular/forms';

export type BollettinoHistoryForm = {
  owner: FormControl<string | null>;
  operationId: FormControl<number | null>;
  operationDate: FormControl<Date | null>;
};
