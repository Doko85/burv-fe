import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DgrValidareViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'tipologiaPubblicazione', label: 'tipologia di pubblicazione', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        codiceInterno: 1001,
        tipologiaPubblicazione: 'Integrale',
        oggetto: 'Approvazione bilancio previsionale 2025',
        dataAtto: new Date('2025-01-15'),
        numeroAtto: '1',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1002,
        tipologiaPubblicazione: 'Solo Oggetto',
        oggetto: 'Aggiornamento regolamento edilizio',
        dataAtto: new Date('2025-01-22'),
        numeroAtto: '2',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1003,
        tipologiaPubblicazione: 'Integrale',
        oggetto: 'Contributi per iniziative culturali',
        dataAtto: new Date('2025-01-30'),
        numeroAtto: '3',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1004,
        tipologiaPubblicazione: 'Solo Oggetto',
        oggetto: 'Piano triennale opere pubbliche',
        dataAtto: new Date('2025-02-05'),
        numeroAtto: '4',
        stato: 'Revocato',
      },
      {
        codiceInterno: 1005,
        tipologiaPubblicazione: 'Integrale',
        oggetto: 'Delibera di approvazione bilancio consuntivo',
        dataAtto: new Date('2025-02-12'),
        numeroAtto: '5',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1006,
        tipologiaPubblicazione: 'Solo Oggetto',
        oggetto: 'Aggiornamento piano rifiuti',
        dataAtto: new Date('2025-02-18'),
        numeroAtto: '6',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1007,
        tipologiaPubblicazione: 'Integrale',
        oggetto: 'Nomina commissione esaminatrice',
        dataAtto: new Date('2025-02-25'),
        numeroAtto: '7',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1008,
        tipologiaPubblicazione: 'Solo Oggetto',
        oggetto: 'Adozione variante al piano regolatore',
        dataAtto: new Date('2025-03-01'),
        numeroAtto: '8',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1009,
        tipologiaPubblicazione: 'Integrale',
        oggetto: 'Approvazione convenzione intercomunale',
        dataAtto: new Date('2025-03-10'),
        numeroAtto: '9',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1010,
        tipologiaPubblicazione: 'Solo Oggetto',
        oggetto: 'Proroga termini bando contributi',
        dataAtto: new Date('2025-03-15'),
        numeroAtto: '10',
        stato: 'Revocato',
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
