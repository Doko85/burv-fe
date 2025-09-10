import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BollettinoHistoryForm } from '../types/bollettino-history-form.type';

@Injectable()
export class BollettinoHistoryViewService {
  getForm(): FormGroup<BollettinoHistoryForm> {
    return new FormGroup<BollettinoHistoryForm>({
      owner: new FormControl<string | null>(null),
      operationId: new FormControl<number | null>(null),
      operationDate: new FormControl<Date | null>(null),
    });
  }

  getColumns(dateTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'date', label: 'Data e ora', template: dateTpl },
      { propName: 'operationDescr', label: 'Operazione', template: null },
      { propName: 'prevState', label: 'Stato precedente', template: null },
      { propName: 'currState', label: 'Stato corrente', template: null },
      { propName: 'owner', label: 'Responsabile', template: null },
      { propName: 'notes', label: 'Dettagli/note', template: null },
      { propName: 'version', label: 'Versione file', template: null },
    ];
  }
}
