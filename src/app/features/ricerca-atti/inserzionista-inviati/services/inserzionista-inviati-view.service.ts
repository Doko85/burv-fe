import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { InserzionistaInviatiForm } from '../types/inserzionista-inviati-form.type';

@Injectable()
export class InserzionistaInviatiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dtDataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<InserzionistaInviatiForm> {
    return new FormGroup<InserzionistaInviatiForm>({
      idAtto: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
      numAtto: new FormControl<number | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
    });
  }
}
