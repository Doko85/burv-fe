import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34ValidareP3Form } from '../types/nv34-validare-p3-form.type';

@Injectable()
export class Nv34ValidareP3ViewService {
  getColumns(dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionistaName', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<NV34ValidareP3Form> {
    return new FormGroup<NV34ValidareP3Form>({
      idAtto: new FormControl<number | null>(null),
      idEnteInserzionista: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
    });
  }
}
