import { FormControl } from '@angular/forms';

export type RicercaAttiForm = {
  idAtto?: FormControl<string | null>;
  attoType?: FormControl<number | null>;
  oggetto?: FormControl<string | null>;
  numAtto?: FormControl<number | null>;
  materiaId?: FormControl<number | null>;
  dataInvioAtto?: FormControl<Date | null>;
  isAttoIntegrale?: FormControl<string | null>; // Optional for PART I/II
  strutturaCode?: FormControl<number | null>; // Optional for PART I/II
  dataAtto?: FormControl<Date | null>; // Optional for PART I/II
  enteInserzionistaCode?: FormControl<number | null>; // Optional for PART III/IV
  dataInsertAtto?: FormControl<Date | null>; // Optional for PART III/IV
};
