import { FormControl } from '@angular/forms';

export type CercaAttiForm = {
  idAtto: FormControl<number | null>;
  attoType?: FormControl<number | null>;
  idStato?: FormControl<number | null>;
  oggetto?: FormControl<string | null>;
  dataAttoDa: FormControl<Date | null>;
  dataAttoA: FormControl<Date | null>;
  dataInvioAttoDa: FormControl<Date | null>;
  dataInvioAttoA: FormControl<Date | null>;
  strutturaCode?: FormControl<number | null>;
  enteInserzionistaCode?: FormControl<number | null>;
  numAtto: FormControl<number | null>;
};
