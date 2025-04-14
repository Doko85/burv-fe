import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOrdInt143ViewService {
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
        codiceInterno: 1001,
        struttura: 'Dipartimento Finanze',
        tipologia: 'Delibera',
        oggetto: 'Approvazione bilancio previsionale 2025',
        dataAtto: new Date('2025-01-15'),
        numeroAtto: '1',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1002,
        struttura: 'Settore Ambiente',
        tipologia: 'Ordinanza',
        oggetto: 'Aggiornamento regolamento ambientale',
        dataAtto: new Date('2025-01-20'),
        numeroAtto: '2',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1003,
        struttura: 'Servizi Sociali',
        tipologia: 'Determina',
        oggetto: 'Contributi alle famiglie',
        dataAtto: new Date('2025-01-25'),
        numeroAtto: '3',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1004,
        struttura: 'Ufficio Tecnico',
        tipologia: 'Delibera',
        oggetto: 'Interventi di manutenzione strade provinciali',
        dataAtto: new Date('2025-01-30'),
        numeroAtto: '4',
        stato: 'Revocato',
      },
      {
        codiceInterno: 1005,
        struttura: 'Area Cultura',
        tipologia: 'Ordinanza',
        oggetto: 'Programmazione eventi primavera',
        dataAtto: new Date('2025-02-04'),
        numeroAtto: '5',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1006,
        struttura: 'Direzione Sanità',
        tipologia: 'Determina',
        oggetto: 'Acquisto materiali sanitari',
        dataAtto: new Date('2025-02-09'),
        numeroAtto: '6',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1007,
        struttura: 'Edilizia Scolastica',
        tipologia: 'Delibera',
        oggetto: 'Manutenzione edifici scolastici',
        dataAtto: new Date('2025-02-14'),
        numeroAtto: '7',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1008,
        struttura: 'Polizia Locale',
        tipologia: 'Ordinanza',
        oggetto: 'Chiusura temporanea vie urbane',
        dataAtto: new Date('2025-02-19'),
        numeroAtto: '8',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1009,
        struttura: 'Risorse Umane',
        tipologia: 'Determina',
        oggetto: 'Assunzione personale a tempo determinato',
        dataAtto: new Date('2025-02-24'),
        numeroAtto: '9',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1010,
        struttura: 'Servizi Informatici',
        tipologia: 'Delibera',
        oggetto: 'Aggiornamento sistema informativo',
        dataAtto: new Date('2025-03-01'),
        numeroAtto: '10',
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
      filter_codiceInterno: new FormControl(),
      filter_struttura: new FormControl(),
      filter_tipologia: new FormControl(),
      filter_oggetto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
