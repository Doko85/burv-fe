import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class BollettiniDaFirmareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numero_bollettino', label: 'N. Burv', template: null },
      { propName: 'tipologia_bollettino_desc', label: 'Tipologia Burv', template: null },
      { propName: 'data_pubblicazione', label: 'Data Pubblicazione', template: dataAttoTpl, headerClass: 'e-align orizontal', bodyClass: 'e-align orizontal' },
      { propName: 'descrizione_bollettino', label: 'Descrizione Burv', template: null },
    ];
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_numero: new FormControl(),
      filter_descrizione: new FormControl(),
      filter_tipologia: new FormControl(),
      filter_dataPubblicazione: new FormControl(),
    });
  }
}
