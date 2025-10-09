import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class ConsultaStoricoViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dataInserimento', label: 'Data e Ora', template: dataAttoTpl },
      { propName: 'operazione', label: 'operazione', template: null },
      { propName: 'statoDescr', label: 'stato attuale', template: null },
      //{ propName: 'statoPrecDescr', label: 'stato precedente', template: null },
      { propName: 'statoSuccessivoDescr', label: 'stato successivo', template: null },
      { propName: 'utenteInsert', label: 'responsabile', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      operation: new FormControl(null),
      operationDate: new FormControl(null),
    });
  }
}
