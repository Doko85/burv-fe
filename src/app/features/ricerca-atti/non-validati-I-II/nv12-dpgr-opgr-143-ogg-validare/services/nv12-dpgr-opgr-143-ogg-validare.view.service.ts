import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DpgrOpgr143OggValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        tipologia: 'Delibera',
        numeroAtto: '001',
        dataAtto: new Date('2025-01-10'),
        oggetto: 'Approvazione piano regionale trasporti',
        codiceInterno: 1001,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '002',
        dataAtto: new Date('2025-01-15'),
        oggetto: 'Misure straordinarie emergenza climatica',
        codiceInterno: 1002,
        stato: 'Bozza',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '003',
        dataAtto: new Date('2025-01-20'),
        oggetto: 'Contributi per attività culturali',
        codiceInterno: 1003,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '004',
        dataAtto: new Date('2025-01-25'),
        oggetto: 'Aggiornamento piano edilizia scolastica',
        codiceInterno: 1004,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '005',
        dataAtto: new Date('2025-02-01'),
        oggetto: 'Limitazioni traffico urbano',
        codiceInterno: 1005,
        stato: 'Revocato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '006',
        dataAtto: new Date('2025-02-06'),
        oggetto: 'Assunzione personale tecnico',
        codiceInterno: 1006,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '007',
        dataAtto: new Date('2025-02-10'),
        oggetto: 'Definizione nuovo piano urbanistico',
        codiceInterno: 1007,
        stato: 'Bozza',
      },
      {
        tipologia: 'Ordinanza',
        numeroAtto: '008',
        dataAtto: new Date('2025-02-14'),
        oggetto: 'Chiusura temporanea per evento sportivo',
        codiceInterno: 1008,
        stato: 'Pubblicato',
      },
      {
        tipologia: 'Determina',
        numeroAtto: '009',
        dataAtto: new Date('2025-02-20'),
        oggetto: 'Erogazione fondi straordinari',
        codiceInterno: 1009,
        stato: 'Approvato',
      },
      {
        tipologia: 'Delibera',
        numeroAtto: '010',
        dataAtto: new Date('2025-02-25'),
        oggetto: 'Riorganizzazione struttura amministrativa',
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
      filter_codiceInterno: new FormControl(),
    });
  }
}
