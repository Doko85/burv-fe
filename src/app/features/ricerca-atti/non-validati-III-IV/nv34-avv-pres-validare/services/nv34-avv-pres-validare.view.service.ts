import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34AvvPresValidareForm } from '../types/nv34-avv-pres-validare-form.type';

@Injectable()
export class Nv34AvvPresValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<NV34AvvPresValidareForm> {
    return new FormGroup<NV34AvvPresValidareForm>({
      idAtto: new FormControl<number | null>(null),
      numAtto: new FormControl<number | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
    });
  }
}
