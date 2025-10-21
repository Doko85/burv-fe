import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { V34VediTuttiForm } from '../types/v34-vedi-tutti-form.type';

@Injectable()
export class V34VediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionistaName', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'dsStato', label: 'stato atto', template: null },
    ];
  }

  getEmptyForm(): FormGroup<V34VediTuttiForm> {
    return new FormGroup<V34VediTuttiForm>({
      idAtto: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
      enteInserzionistaCode: new FormControl(),
      idStato: new FormControl<number | null>(null),
      oggetto: new FormControl<string | null>(null),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      dataInvioAttoDa: new FormControl(),
      dataInvioAttoA: new FormControl(),
      numAtto: new FormControl<number | null>(null),
    });
  }
}
