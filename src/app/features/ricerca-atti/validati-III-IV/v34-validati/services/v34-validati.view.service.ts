import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { V34ValidatiForm } from '../types/v34-validati-form.type';

@Injectable()
export class V34ValidatiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<V34ValidatiForm> {
    return new FormGroup<V34ValidatiForm>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_tipologia: new FormControl<number | null>(null),
      filter_idEnteInserzionista: new FormControl<number | null>(null),
      filter_oggetto: new FormControl<string | null>(null),
      filter_dataAtto: new FormControl<Date | null>(null),
      filter_dataInvioAtto: new FormControl<Date | null>(null),
      filter_numAtto: new FormControl<number | null>(null),
    });
  }
}
