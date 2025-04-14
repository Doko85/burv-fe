import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOrdIntValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        tipologia: 'Delibera',
        numeroAtto: '123',
        dataAtto: new Date('2025-01-15'),
        struttura: 'Dipartimento Finanze',
        oggetto: 'Approvazione bilancio previsionale 2025',
        codiceInterno: 1001,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '124',
        dataAtto: new Date('2025-01-20'),
        struttura: 'Settore Ambiente',
        oggetto: 'Limitazioni traffico veicolare',
        codiceInterno: 1002,
        stato: 'Approvato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '125',
        dataAtto: new Date('2025-01-25'),
        struttura: 'Servizi Sociali',
        oggetto: 'Contributi per famiglie numerose',
        codiceInterno: 1003,
        stato: 'Bozza',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '126',
        dataAtto: new Date('2025-02-01'),
        struttura: 'Ufficio Tecnico',
        oggetto: 'Manutenzione stradale',
        codiceInterno: 1004,
        stato: 'Revocato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '127',
        dataAtto: new Date('2025-02-08'),
        struttura: 'Area Cultura',
        oggetto: 'Eventi culturali primavera 2025',
        codiceInterno: 1005,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '128',
        dataAtto: new Date('2025-02-12'),
        struttura: 'Direzione Sanità',
        oggetto: 'Acquisto dispositivi di protezione',
        codiceInterno: 1006,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '129',
        dataAtto: new Date('2025-02-20'),
        struttura: 'Edilizia Scolastica',
        oggetto: 'Interventi edilizi scuole elementari',
        codiceInterno: 1007,
        stato: 'Bozza',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '130',
        dataAtto: new Date('2025-03-01'),
        struttura: 'Polizia Locale',
        oggetto: 'Chiusura strade per gara podistica',
        codiceInterno: 1008,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '131',
        dataAtto: new Date('2025-03-05'),
        struttura: 'Risorse Umane',
        oggetto: 'Assunzione personale tecnico',
        codiceInterno: 1009,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '132',
        dataAtto: new Date('2025-03-10'),
        struttura: 'Servizi Informatici',
        oggetto: 'Aggiornamento infrastruttura IT',
        codiceInterno: 1010,
        stato: 'Pubblicato',
      },
    ];
  }

  getTableData(): GridData<AttoResponse> {
    return {
      totalItems: 230,
      data: this.getData(),
    };
  }

  getEmptyForm(): FormGroup {
    return new FormGroup({
      filter_numeroAtto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_struttura: new FormControl(),
    });
  }
}
