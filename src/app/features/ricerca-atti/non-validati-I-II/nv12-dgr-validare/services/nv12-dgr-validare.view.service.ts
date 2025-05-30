import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DgrValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'tipologiaPubblicazione', label: 'tipologia di pubblicazione', template: null },
      { propName: 'idAtto', label: 'codice interno', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_idAtto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numAtto: new FormControl(),
    });
  }
}
