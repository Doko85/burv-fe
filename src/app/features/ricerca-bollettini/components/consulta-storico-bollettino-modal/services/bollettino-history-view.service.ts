import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BollettinoHistoryForm } from '../types/bollettino-history-form.type';

@Injectable()
export class BollettinoHistoryViewService {
  getForm(): FormGroup<BollettinoHistoryForm> {
    return new FormGroup<BollettinoHistoryForm>({
      utente: new FormControl<string | null>(null),
      operazione: new FormControl<string | null>(null),
      dataOperazione: new FormControl<Date | null>(null),
    });
  }

  getColumns(
    dateTpl: TemplateRef<unknown>,
    stateTpl: TemplateRef<unknown>,
    prevStateTpl: TemplateRef<unknown>,
    operationTpl: TemplateRef<unknown>,
  ): TableColumn[] {
    return [
      { propName: 'dataInserimento', label: 'Data Inserimento', template: dateTpl },
      { propName: 'operazione', label: 'Operazione', template: operationTpl },
      { propName: 'stato', label: 'Stato precedente', template: prevStateTpl },
      { propName: 'statoPrecedente', label: 'Stato corrente', template: stateTpl },
      { propName: 'utente', label: 'Responsabile', template: null },
    ];
  }
}
