import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class CercaAttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      idAtto: new FormControl(),
      tipologia: new FormControl(),
      stato: new FormControl(),
      oggetto: new FormControl(),
      dataAtto: new FormControl(),
      dataInvioAtto: new FormControl(),
      struttura: new FormControl(),
      idEnteInserzionista: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
