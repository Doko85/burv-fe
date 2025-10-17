import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { InserzionistaRifiutatiForm } from '../types/inserzionista-rifiutati-form.type';

@Injectable()
export class InserzionistaRifiutatiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<InserzionistaRifiutatiForm> {
    return new FormGroup<InserzionistaRifiutatiForm>({
      idAtto: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
      numAtto: new FormControl<number | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
    });
  }
}
