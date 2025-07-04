import { FormControl } from '@angular/forms';

export type CercaAttiForm = {
  idAtto: FormControl<number | null>;
  attoType?: FormControl<number | null>;
  idStato?: FormControl<number | null>;
  oggetto?: FormControl<string | null>;
  dataAtto: FormControl<Date | null>;
  dataInvioAtto: FormControl<Date | null>;
  strutturaCode?: FormControl<number | null>;
  enteInserzionistaCode?: FormControl<number | null>;
  numAtto: FormControl<number | null>;
};
