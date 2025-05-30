import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12BozzaViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      {
        propName: 'bollettinoDelPersonale',
        label: 'burv pers',
        template: bollettinoDelPersonaleTpl,
        headerClass: 'e-align orizontal',
        bodyClass: 'e-align orizontal',
      },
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
