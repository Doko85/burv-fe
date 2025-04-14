import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12BozzaViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      {
        propName: 'bollettinoDelPersonale',
        label: 'bollettino del personale',
        template: bollettinoDelPersonaleTpl,
        classHeader: 'e-align orizontal',
        classBody: 'e-align orizontal',
      },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        codiceInterno: 1001,
        tipologia: 'Delibera',
        oggetto: 'Approvazione bilancio previsionale 2025',
        dataAtto: new Date('2025-01-15'),
        numeroAtto: '1',
        bollettinoDelPersonale: true,
        stato: 'Approvato',
      },
      {
        codiceInterno: 1002,
        tipologia: 'Ordinanza',
        oggetto: 'Limitazione traffico veicolare nei mesi invernali',
        dataAtto: new Date('2025-02-10'),
        numeroAtto: '12',
        bollettinoDelPersonale: false,
        stato: 'Bozza',
      },
      {
        codiceInterno: 1003,
        tipologia: 'Determina',
        oggetto: 'Erogazione fondi per iniziative giovanili',
        dataAtto: new Date('2025-03-05'),
        numeroAtto: '205',
        bollettinoDelPersonale: false,
        stato: 'Approvato',
      },
      {
        codiceInterno: 1004,
        tipologia: 'Delibera',
        oggetto: 'Interventi di manutenzione stradale',
        dataAtto: new Date('2025-03-20'),
        numeroAtto: '78',
        bollettinoDelPersonale: true,
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1005,
        tipologia: 'Ordinanza',
        oggetto: 'Programmazione eventi culturali estivi',
        dataAtto: new Date('2025-04-02'),
        numeroAtto: '44',
        bollettinoDelPersonale: false,
        stato: 'Revocato',
      },
      {
        codiceInterno: 1006,
        tipologia: 'Determina',
        oggetto: 'Acquisto dispositivi di protezione individuale',
        dataAtto: new Date('2025-01-25'),
        numeroAtto: '301',
        bollettinoDelPersonale: true,
        stato: 'Approvato',
      },
      {
        codiceInterno: 1007,
        tipologia: 'Delibera',
        oggetto: "Ristrutturazione scuola primaria 'Manzoni'",
        dataAtto: new Date('2025-05-10'),
        numeroAtto: '91',
        bollettinoDelPersonale: false,
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1008,
        tipologia: 'Ordinanza',
        oggetto: 'Chiusura strade per evento sportivo',
        dataAtto: new Date('2025-06-12'),
        numeroAtto: '150',
        bollettinoDelPersonale: false,
        stato: 'Bozza',
      },
      {
        codiceInterno: 1009,
        tipologia: 'Determina',
        oggetto: 'Assunzione personale a tempo determinato',
        dataAtto: new Date('2025-02-18'),
        numeroAtto: '32',
        bollettinoDelPersonale: true,
        stato: 'Approvato',
      },
      {
        codiceInterno: 1010,
        tipologia: 'Delibera',
        oggetto: 'Aggiornamento sistemi informatici provinciali',
        dataAtto: new Date('2025-03-30'),
        numeroAtto: '67',
        bollettinoDelPersonale: false,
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
      filter_dataAtto: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
