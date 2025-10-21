import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12BozzaViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'idAtto', label: 'codice interno', template: null },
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
      idAtto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
