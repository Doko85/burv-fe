import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOrdIntValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'numeroAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'oggetto', label: 'oggetto', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_numeroAtto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_struttura: new FormControl(),
    });
  }
}
