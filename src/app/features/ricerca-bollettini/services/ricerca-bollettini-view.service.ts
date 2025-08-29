import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BollettinoSearchForm } from '../types/bollettino-search-form.type';

@Injectable()
export class RicercaBollettiniViewService {
  getForm(state: number | null): FormGroup<BollettinoSearchForm> {
    const form = new FormGroup<BollettinoSearchForm>({
      lst_idsTipology: new FormControl<number | null>(null),
      lst_idsSubTipology: new FormControl<number | null>(null),
      datePublish: new FormControl<Date | null>(null),
      numBurv: new FormControl<string | null>(null),
      descrizione: new FormControl<string | null>(null),
    });

    if (!state) {
      form.addControl('lst_idsState', new FormControl<number | null>(null));
    }

    return form;
  }

  getColumns(dateTpl: TemplateRef<unknown>, state: number | null): TableColumn[] {
    const columns = [
      { propName: 'numero', label: 'Numero', template: null },
      { propName: 'tipoBollettinoDescr', label: 'Tipologia', template: null },
      { propName: 'dataPubblicazione', label: 'Data di Pubblicazione', template: dateTpl },
      { propName: 'descrizioneBollettino', label: 'Descrizione', template: null },
    ];

    if (!state) {
      columns.push({ propName: 'statoDescr', label: 'stato', template: null });
    }

    return columns;
  }
}
