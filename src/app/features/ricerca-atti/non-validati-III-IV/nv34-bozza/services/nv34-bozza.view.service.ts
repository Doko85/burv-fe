import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34BozzaForm } from '../types/nv34-bozza-form.type';

@Injectable()
export class Nv34BozzaViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
    ];
  }

  getEmptyForm(): FormGroup<NV34BozzaForm> {
    return new FormGroup<NV34BozzaForm>({
      filter_idAtto: new FormControl<number | null>(null),
      filter_idEnteInserzionista: new FormControl<number | null>(null),
      filter_tipologia: new FormControl<number | null>(null),
    });
  }
}
