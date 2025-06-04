import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { V34VediTuttiForm } from '../types/v34-vedi-tutti-form.type';

@Injectable()
export class V34VediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup<V34VediTuttiForm> {
    return new FormGroup<V34VediTuttiForm>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_tipologia: new FormControl<number | null>(null),
      filter_idEnteInserzionista: new FormControl<number | null>(null),
      filter_idStato: new FormControl<number | null>(null),
      filter_oggetto: new FormControl<string | null>(null),
      filter_dataAtto: new FormControl<Date | null>(null),
      filter_dataInvioAtto: new FormControl<Date | null>(null),
      filter_numAtto: new FormControl<number | null>(null),
    });
  }
}
