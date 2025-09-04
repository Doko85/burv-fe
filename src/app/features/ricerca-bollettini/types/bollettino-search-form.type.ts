import { FormControl } from '@angular/forms';

export type BollettinoSearchForm = {
  lst_idsState?: FormControl<number | null>;
  lst_idsTipology?: FormControl<number | null>;
  lst_idsSubTipology?: FormControl<number | null>;
  datePublish?: FormControl<Date | null>;
  numBurv?: FormControl<string | null>;
  descrizione?: FormControl<string | null>;
};
