import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DdrOrdOggValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, bollettinoDelPersonaleTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'bollettinoDelPersonale', label: 'bollettino del personale', template: bollettinoDelPersonaleTpl, classBody: 'e-align orizontal' },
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
        bollettinoDelPersonale: true,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '124',
        dataAtto: new Date('2025-01-20'),
        struttura: 'Settore Ambiente',
        oggetto: 'Regolamento gestione rifiuti urbani',
        codiceInterno: 1002,
        bollettinoDelPersonale: false,
        stato: 'Bozza',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '125',
        dataAtto: new Date('2025-01-25'),
        struttura: 'Servizi Sociali',
        oggetto: 'Erogazione fondi per disabilità',
        codiceInterno: 1003,
        bollettinoDelPersonale: false,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '126',
        dataAtto: new Date('2025-02-01'),
        struttura: 'Ufficio Tecnico',
        oggetto: 'Progetto viabilità urbana',
        codiceInterno: 1004,
        bollettinoDelPersonale: true,
        stato: 'Revocato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '127',
        dataAtto: new Date('2025-02-08'),
        struttura: 'Area Cultura',
        oggetto: 'Piano eventi primavera',
        codiceInterno: 1005,
        bollettinoDelPersonale: true,
        stato: 'Approvato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '128',
        dataAtto: new Date('2025-02-12'),
        struttura: 'Direzione Sanità',
        oggetto: 'Acquisto materiale sanitario',
        codiceInterno: 1006,
        bollettinoDelPersonale: false,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '129',
        dataAtto: new Date('2025-02-20'),
        struttura: 'Edilizia Scolastica',
        oggetto: 'Ristrutturazione plessi scolastici',
        codiceInterno: 1007,
        bollettinoDelPersonale: true,
        stato: 'Bozza',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '130',
        dataAtto: new Date('2025-03-01'),
        struttura: 'Polizia Locale',
        oggetto: 'Chiusura strade per evento sportivo',
        codiceInterno: 1008,
        bollettinoDelPersonale: false,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '131',
        dataAtto: new Date('2025-03-05'),
        struttura: 'Risorse Umane',
        oggetto: 'Concorso pubblico area tecnica',
        codiceInterno: 1009,
        bollettinoDelPersonale: true,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '132',
        dataAtto: new Date('2025-03-10'),
        struttura: 'Servizi Informatici',
        oggetto: 'Aggiornamento server centrali',
        codiceInterno: 1010,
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
      filter_struttura: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
