import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { V12AssociatiForm } from '../types/v12-associati-form.type';

@Injectable()
export class V12AssociatiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
    ];
  }

  getEmptyForm(): FormGroup<V12AssociatiForm> {
    return new FormGroup<V12AssociatiForm>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_idStruttura: new FormControl<number | null>(null),
      filter_tipologia: new FormControl<number | null>(null),
      filter_oggetto: new FormControl<string | null>(null),
      filter_dataAtto: new FormControl<Date | null>(null),
      filter_dataInvioAtto: new FormControl<Date | null>(null),
      filter_numAtto: new FormControl<number | null>(null),
    });
  }
}
