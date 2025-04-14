import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12DpgrOpgr143ViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        codiceInterno: 1001,
        tipologia: 'DPGR',
        oggetto: 'Approvazione piano sanitario regionale',
        dataAtto: new Date('2025-01-10'),
        numeroAtto: '101',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1002,
        tipologia: 'OPGR',
        oggetto: 'Misure straordinarie per emergenza climatica',
        dataAtto: new Date('2025-01-15'),
        numeroAtto: '102',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1003,
        tipologia: 'DPGR',
        oggetto: 'Nomina direttore generale ASL',
        dataAtto: new Date('2025-01-20'),
        numeroAtto: '103',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1004,
        tipologia: 'OPGR',
        oggetto: 'Chiusura scuole per emergenza neve',
        dataAtto: new Date('2025-01-25'),
        numeroAtto: '104',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1005,
        tipologia: 'DPGR',
        oggetto: 'Definizione nuovo assetto territoriale',
        dataAtto: new Date('2025-01-28'),
        numeroAtto: '105',
        stato: 'Revocato',
      },
      {
        codiceInterno: 1006,
        tipologia: 'OPGR',
        oggetto: 'Limitazioni alla circolazione per inquinamento',
        dataAtto: new Date('2025-02-02'),
        numeroAtto: '106',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1007,
        tipologia: 'DPGR',
        oggetto: 'Approvazione regolamento edilizio regionale',
        dataAtto: new Date('2025-02-07'),
        numeroAtto: '107',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1008,
        tipologia: 'OPGR',
        oggetto: 'Contenimento della fauna selvatica',
        dataAtto: new Date('2025-02-12'),
        numeroAtto: '108',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1009,
        tipologia: 'DPGR',
        oggetto: 'Piano regionale trasporti pubblici',
        dataAtto: new Date('2025-02-18'),
        numeroAtto: '109',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1010,
        tipologia: 'OPGR',
        oggetto: 'Interventi straordinari per la sanità',
        dataAtto: new Date('2025-02-25'),
        numeroAtto: '110',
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
      filter_tipologia: new FormControl(),
      filter_oggetto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
