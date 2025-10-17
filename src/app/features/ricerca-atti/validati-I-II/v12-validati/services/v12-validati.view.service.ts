import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { V12ValidatiForm } from '../types/v12-validati-form.type';

@Injectable()
export class V12ValidatiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'idAtto', label: 'codice interno', template: null },
    ];
  }

  getEmptyForm(): FormGroup<V12ValidatiForm> {
    return new FormGroup<V12ValidatiForm>({
      idAtto: new FormControl<number | null>(null),
      idStruttura: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
      oggetto: new FormControl<string | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      dataInvioAttoDa: new FormControl(),
      dataInvioAttoA: new FormControl(),
      numAtto: new FormControl<number | null>(null),
    });
  }
}
