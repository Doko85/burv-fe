import { TableColumn } from '@components/layout/table/models/table-column.type';
import { BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { RicercaAttiForm } from '../models/ricerca-atti-form.type';

@Injectable()
export class CreazioneBollettinoViewService {
  getColumnsPt1(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'Numero Atto', template: null },
      { propName: 'dataAtto', label: 'Data Atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'Data Invio', template: dataInvioAttoTpl },
      { propName: 'tipoAttoDescr', label: 'Tipologia Atto', template: null },
      { propName: 'strutturaName', label: 'Struttura', template: null },
      { propName: 'oggetto', label: 'Oggetto', template: null, isClampable: true },
      { propName: 'codInternoAtto', label: 'Codice Interno', template: null },
    ];
  }

  getColumnsPt2(dataInvioAttoTpl: TemplateRef<unknown>, dataInsertAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codInternoAtto', label: 'Codice Interno', template: null },
      { propName: 'enteInserzionistaName', label: 'Ente Inserzionista', template: null },
      { propName: 'tipoAttoDescr', label: 'Tipologia Atto', template: null },
      { propName: 'oggetto', label: 'Oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'Numero', template: null },
      { propName: 'dataInsertAtto', label: 'Data Inserimento', template: dataInvioAttoTpl },
      { propName: 'dataInvioAtto', label: 'Data Invio', template: dataInsertAttoTpl },
    ];
  }

  getActionColumns(): TableColumn[] {
    return [
      { propName: 'Sposta', label: 'Sposta', template: null },
      { propName: 'Rimuovi', label: 'Rimuovi', template: null },
    ];
  }

  getForm(bollettinoRequest: BaseAttiAssociabiliRequest): FormGroup<RicercaAttiForm> {
    const form = new FormGroup<RicercaAttiForm>({
      idAtto: new FormControl<string>(''),
      attoType: new FormControl<number | null>(null),
      oggetto: new FormControl<string>(''),
      numAtto: new FormControl<number | null>(null),
      materiaId: new FormControl<number | null>(null),
      dataInvioAtto: new FormControl<Date | null>(null),
    });

    if (bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI) {
      form.addControl('strutturaCode', new FormControl<number | null>(null));
      form.addControl(
        'isAttoIntegrale',
        new FormControl<string | null>(bollettinoRequest.tipoBollettinoid === 2 && bollettinoRequest.sottoTipoBollettinoid === 1 ? 'N' : null),
      );
      form.addControl('dataAtto', new FormControl<Date | null>(null));
    } else if (bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI) {
      form.addControl('enteInserzionistaCode', new FormControl<number | null>(null));
      form.addControl('dataInserimentoAtto', new FormControl<Date | null>(null));
    }

    return form;
  }
}
