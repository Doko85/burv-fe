import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOrdInt143ViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_idAtto: new FormControl(),
      filter_struttura: new FormControl(),
      filter_tipologia: new FormControl(),
      filter_oggetto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numAtto: new FormControl(),
    });
  }
}
