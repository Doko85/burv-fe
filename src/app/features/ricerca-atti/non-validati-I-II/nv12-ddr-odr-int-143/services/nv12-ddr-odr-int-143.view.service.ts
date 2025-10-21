import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOdrInt143ViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      idAtto: new FormControl(),
      idStruttura: new FormControl(),
      tipologia: new FormControl(),
      oggetto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
