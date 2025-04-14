import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class Nv12VediTuttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        numeroAtto: '001',
        dataAtto: new Date('2025-01-10'),
        dataInvioAtto: new Date('2025-01-12'),
        tipologia: 'Delibera',
        struttura: 'Dipartimento Finanze',
        oggetto: 'Approvazione piano regionale trasporti',
        codiceInterno: 1001,
        stato: 'Pubblicato',
      },
      {
        numeroAtto: '002',
        dataAtto: new Date('2025-01-15'),
        dataInvioAtto: new Date('2025-01-16'),
        tipologia: 'Ordinanza',
        struttura: 'Settore Ambiente',
        oggetto: 'Emergenza smog: limitazioni traffico',
        codiceInterno: 1002,
        stato: 'Bozza',
      },
      {
        numeroAtto: '003',
        dataAtto: new Date('2025-01-20'),
        dataInvioAtto: new Date('2025-01-21'),
        tipologia: 'Determina',
        struttura: 'Servizi Sociali',
        oggetto: 'Finanziamenti per servizi scolastici',
        codiceInterno: 1003,
        stato: 'Approvato',
      },
      {
        numeroAtto: '004',
        dataAtto: new Date('2025-01-25'),
        dataInvioAtto: new Date('2025-01-27'),
        tipologia: 'Delibera',
        struttura: 'Ufficio Tecnico',
        oggetto: 'Lavori di riqualificazione urbana',
        codiceInterno: 1004,
        stato: 'Revocato',
      },
      {
        numeroAtto: '005',
        dataAtto: new Date('2025-02-01'),
        dataInvioAtto: new Date('2025-02-03'),
        tipologia: 'Ordinanza',
        struttura: 'Area Cultura',
        oggetto: 'Programmazione eventi primavera 2025',
        codiceInterno: 1005,
        stato: 'Pubblicato',
      },
      {
        numeroAtto: '006',
        dataAtto: new Date('2025-02-06'),
        dataInvioAtto: new Date('2025-02-07'),
        tipologia: 'Determina',
        struttura: 'Direzione Sanità',
        oggetto: 'Acquisto materiale sanitario',
        codiceInterno: 1006,
        stato: 'Approvato',
      },
      {
        numeroAtto: '007',
        dataAtto: new Date('2025-02-10'),
        dataInvioAtto: new Date('2025-02-12'),
        tipologia: 'Delibera',
        struttura: 'Edilizia Scolastica',
        oggetto: 'Piano interventi scuole primarie',
        codiceInterno: 1007,
        stato: 'Bozza',
      },
      {
        numeroAtto: '008',
        dataAtto: new Date('2025-02-14'),
        dataInvioAtto: new Date('2025-02-16'),
        tipologia: 'Ordinanza',
        struttura: 'Polizia Locale',
        oggetto: 'Chiusura strade per eventi sportivi',
        codiceInterno: 1008,
        stato: 'Pubblicato',
      },
      {
        numeroAtto: '009',
        dataAtto: new Date('2025-02-20'),
        dataInvioAtto: new Date('2025-02-21'),
        tipologia: 'Determina',
        struttura: 'Risorse Umane',
        oggetto: 'Concorso per personale tecnico',
        codiceInterno: 1009,
        stato: 'Approvato',
      },
      {
        numeroAtto: '010',
        dataAtto: new Date('2025-02-25'),
        dataInvioAtto: new Date('2025-02-28'),
        tipologia: 'Delibera',
        struttura: 'Servizi Informatici',
        oggetto: 'Aggiornamento sistemi informatici',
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
      filter_codiceInterno: new FormControl(),
      filter_tipologia: new FormControl(),
      filter_stato: new FormControl(),
      filter_oggetto: new FormControl(),
      filter_dataAtto: new FormControl(),
      filter_dataInvioAtto: new FormControl(),
      filter_struttura: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
