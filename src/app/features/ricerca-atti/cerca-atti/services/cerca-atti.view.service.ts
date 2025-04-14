import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Injectable()
export class CercaAttiViewService {
  getColumns(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codiceInterno', label: 'codice interno', template: null },
      { propName: 'struttura', label: 'struttura', template: null },
      { propName: 'enteInserzionista', label: 'ente inserzionista', template: null },
      { propName: 'tipologia', label: 'tipologia', template: null },
      { propName: 'oggetto', label: 'oggetto', template: null },
      { propName: 'dataAtto', label: 'data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'data invio atto', template: dataInvioAttoTpl },
      { propName: 'numeroAtto', label: 'numero atto', template: null },
      { propName: 'stato', label: 'stato', template: null },
    ];
  }

  getData(): AttoResponse[] {
    return [
      {
        codiceInterno: 1001,
        struttura: 'Dipartimento Finanze',
        enteInserzionista: 'Regione Veneto',
        tipologia: 'Delibera',
        oggetto: 'Approvazione bilancio previsionale 2025',
        dataAtto: new Date('2025-01-15'),
        dataInvioAtto: new Date('2025-01-18'),
        numeroAtto: '1',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1002,
        struttura: 'Settore Ambiente',
        enteInserzionista: 'Comune di Padova',
        tipologia: 'Ordinanza',
        oggetto: 'Limitazione traffico veicolare nei mesi invernali',
        dataAtto: new Date('2025-02-10'),
        dataInvioAtto: new Date('2025-02-11'),
        numeroAtto: '12',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1003,
        struttura: 'Servizi Sociali',
        enteInserzionista: 'Comune di Verona',
        tipologia: 'Determina',
        oggetto: 'Contributi alle famiglie numerose',
        dataAtto: new Date('2025-03-05'),
        dataInvioAtto: new Date('2025-03-06'),
        numeroAtto: '205',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1004,
        struttura: 'Ufficio Tecnico',
        enteInserzionista: 'Provincia di Vicenza',
        tipologia: 'Delibera',
        oggetto: 'Interventi di manutenzione stradale',
        dataAtto: new Date('2025-03-20'),
        dataInvioAtto: new Date('2025-03-21'),
        numeroAtto: '78',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1005,
        struttura: 'Area Cultura',
        enteInserzionista: 'Regione Veneto',
        tipologia: 'Ordinanza',
        oggetto: 'Programmazione eventi culturali estivi',
        dataAtto: new Date('2025-04-02'),
        dataInvioAtto: new Date('2025-04-03'),
        numeroAtto: '44',
        stato: 'Revocato',
      },
      {
        codiceInterno: 1006,
        struttura: 'Direzione Sanità',
        enteInserzionista: 'ASL Venezia',
        tipologia: 'Determina',
        oggetto: 'Acquisto dispositivi di protezione individuale',
        dataAtto: new Date('2025-01-25'),
        dataInvioAtto: new Date('2025-01-26'),
        numeroAtto: '301',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1007,
        struttura: 'Edilizia Scolastica',
        enteInserzionista: 'Comune di Treviso',
        tipologia: 'Delibera',
        oggetto: "Ristrutturazione scuola primaria 'Manzoni'",
        dataAtto: new Date('2025-05-10'),
        dataInvioAtto: new Date('2025-05-11'),
        numeroAtto: '91',
        stato: 'Pubblicato',
      },
      {
        codiceInterno: 1008,
        struttura: 'Polizia Locale',
        enteInserzionista: 'Unione Comuni Dolomiti',
        tipologia: 'Ordinanza',
        oggetto: 'Chiusura strade per evento sportivo',
        dataAtto: new Date('2025-06-12'),
        dataInvioAtto: new Date('2025-06-13'),
        numeroAtto: '150',
        stato: 'Bozza',
      },
      {
        codiceInterno: 1009,
        struttura: 'Risorse Umane',
        enteInserzionista: 'Comune di Belluno',
        tipologia: 'Determina',
        oggetto: 'Assunzione personale a tempo determinato',
        dataAtto: new Date('2025-02-18'),
        dataInvioAtto: new Date('2025-02-19'),
        numeroAtto: '32',
        stato: 'Approvato',
      },
      {
        codiceInterno: 1010,
        struttura: 'Servizi Informatici',
        enteInserzionista: 'Provincia di Rovigo',
        tipologia: 'Delibera',
        oggetto: 'Aggiornamento sistemi informatici provinciali',
        dataAtto: new Date('2025-03-30'),
        dataInvioAtto: new Date('2025-04-01'),
        numeroAtto: '67',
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
      filter_enteInserzionista: new FormControl(),
      filter_numeroAtto: new FormControl(),
    });
  }
}
