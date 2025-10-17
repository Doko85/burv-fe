import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { CercaAttiForm } from '../types/cerca-atti-form.type';

@Injectable()
export class CercaAttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      { propName: 'strutturaName', label: 'struttura', template: null },
      { propName: 'enteInserzionistaName', label: 'ente inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'dsStato', label: 'stato', template: null },
    ];
  }

  getEmptyForm(): FormGroup<CercaAttiForm> {
    return new FormGroup<CercaAttiForm>({
      idAtto: new FormControl(),
      attoType: new FormControl(),
      idStato: new FormControl(),
      oggetto: new FormControl(),
      dataAttoDa: new FormControl(),
      dataAttoA: new FormControl(),
      dataInvioAttoDa: new FormControl(),
      dataInvioAttoA: new FormControl(),
      strutturaCode: new FormControl(),
      enteInserzionistaCode: new FormControl(),
      numAtto: new FormControl(),
    });
  }
}
