import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DgrValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, fgIntegraleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'fgIntegrale', label: 'tipologia di pubblicazione', template: fgIntegraleTpl },
      { propName: 'idAtto', label: 'codice interno', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      idAtto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
