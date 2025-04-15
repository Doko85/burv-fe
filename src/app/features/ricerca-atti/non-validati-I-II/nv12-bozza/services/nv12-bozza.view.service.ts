import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12BozzaViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      {
        propName: 'bollettinoDelPersonale',
        label: 'bollettino del personale',
        template: bollettinoDelPersonaleTpl,
        classHeader: 'e-align orizontal',
        classBody: 'e-align orizontal',
      },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_codiceInterno: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
