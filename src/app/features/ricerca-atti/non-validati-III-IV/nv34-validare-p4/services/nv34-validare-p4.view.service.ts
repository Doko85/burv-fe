import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34ValidareP4Form } from '../types/nv34-validare-p4-form.type';

@Injectable()
export class Nv34ValidareP4ViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionistaName', label: 'ente inserzionista', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dtDataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<NV34ValidareP4Form> {
    return new FormGroup<NV34ValidareP4Form>({
      idAtto: new FormControl<number | null>(null),
      idEnteInserzionista: new FormControl<number | null>(null),
      numAtto: new FormControl<number | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
    });
  }
}
