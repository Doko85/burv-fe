import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34VediTuttiForm } from '../types/nv34-vedi-tutti-form.type';

@Injectable()
export class NV34VediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup<NV34VediTuttiForm> {
    return new FormGroup<NV34VediTuttiForm>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_tipologia: new FormControl<number | null>(null),
      filter_stato: new FormControl<number | null>(null),
      filter_oggetto: new FormControl<string | null>(null),
      filter_dataAtto: new FormControl<Date | null>(null),
      filter_dataInvioAtto: new FormControl<Date | null>(null),
      filter_numAtto: new FormControl<number | null>(null),
      filter_idEnteInserzionista: new FormControl<number | null>(null),
    });
  }
}
