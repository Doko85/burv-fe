import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34ValidareP4Form } from '../types/nv34-validare-p4-form.type';

@Injectable()
export class Nv34ValidareP4ViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dtDataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'numAtto', label: 'n. atto', template: null },
    ];
  }

  getEmptyForm(): FormGroup<NV34ValidareP4Form> {
    return new FormGroup<NV34ValidareP4Form>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_idEnteInserzionista: new FormControl<number | null>(null),
      filter_numAtto: new FormControl<number | null>(null),
      filter_dataAtto: new FormControl<Date | null>(null),
    });
  }
}
