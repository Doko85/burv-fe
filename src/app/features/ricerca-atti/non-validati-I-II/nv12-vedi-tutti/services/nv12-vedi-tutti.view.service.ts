import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12VediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsStato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      idAtto: new FormControl(),
      tipologia: new FormControl(),
      stato: new FormControl(),
      oggetto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      dataInvioAttoDa: new FormControl(),
      dataInvioAttoA: new FormControl(),
      struttura: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
