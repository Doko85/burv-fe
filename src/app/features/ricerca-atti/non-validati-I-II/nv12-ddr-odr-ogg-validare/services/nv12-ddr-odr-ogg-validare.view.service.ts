import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOdrOggValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'bollettinoDelPersonale', label: 'burv pers', template: bollettinoDelPersonaleTpl, bodyClass: 'e-align orizontal' },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      idStruttura: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
