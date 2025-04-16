import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class ConsultaStoricoViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'dataOperazione', label: 'Data e Ora', template: dataAttoTpl },
      { propName: 'operazione', label: 'operazione', template: null },
      { propName: 'statoPrecedende', label: 'stato precedente', template: null },
      { propName: 'statoSuccessivo', label: 'stato successivo', template: null },
      { propName: 'responsabile', label: 'responsabile', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      consultaStorico_numeroAtto: new FormControl(null),
      consultaStorico_operazione: new FormControl(null),
      consultaStorico_dataOperazione: new FormControl(null),
    });
  }
}
