import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class CercaAttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_codiceInterno: new FormControl(),
      filter_tipologia: new FormControl(),
      filter_stato: new FormControl(),
      filter_oggetto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_dataInvioAtto: new FormControl(),
      filter_struttura: new FormControl(),
      filter_enteInserzionista: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
