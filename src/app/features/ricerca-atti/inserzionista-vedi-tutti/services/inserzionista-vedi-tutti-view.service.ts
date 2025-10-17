import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { InserzionistaVediTuttiForm } from '../types/inserzionista-vedi-tutti-form.type';

@Injectable()
export class InserzionistaVediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dsStato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup<InserzionistaVediTuttiForm> {
    return new FormGroup<InserzionistaVediTuttiForm>({
      idAtto: new FormControl(),
      tipologia: new FormControl(),
      stato: new FormControl(),
      oggetto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      struttura: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
