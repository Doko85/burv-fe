import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';

import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AttoHttpService {
  // readonly #http: HttpClient = inject(HttpClient);

  // getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>>{
  //     return this.#http.post<GridData<StoricoAtto>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/GetStoricoAtto`, consultaStoricoRequest);
  // }

  // getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>>{
  //     return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/CercaAtto`, cercaAttoRequest);
  // }

  getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>> {
    console.log(consultaStoricoRequest);
    return of({
      totalItems: this.storicoAtti.length,
      data: this.storicoAtti,
    });
  }

  getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>> {
    console.log('getCercaAtto', cercaAttoRequest);
    switch (cercaAttoRequest.attoSearchType) {
      case AttoSearchType.NONVALIDATI_I_II_CERCA_TUTTI: {
        return of({
          totalItems: this.NONVALIDATI_I_II_CERCA_TUTTI_LIST.length,
          data: this.NONVALIDATI_I_II_CERCA_TUTTI_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_BOZZA: {
        return of({
          totalItems: this.NONVALIDATI_I_II_BOZZA_LIST.length,
          data: this.NONVALIDATI_I_II_BOZZA_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DGR_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_143: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DDR_ODR_143_LIST.length,
          data: this.NONVALIDATI_I_II_DDR_ODR_143_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_OGGETTO_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_I_II_DPGR_OPGR_143_OGGETTO_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_I_II_DPGR_OPGR_143_OGGETTO_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_BOZZA: {
        return of({
          totalItems: this.NONVALIDATI_III_IV_BOZZA_LIST.length,
          data: this.NONVALIDATI_III_IV_BOZZA_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE: {
        return of({
          totalItems: this.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE_LIST.length,
          data: this.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.VALIDATI_I_II_ATTI_VALIDATI: {
        return of({
          totalItems: this.VALIDATI_I_II_ATTI_VALIDATI_LIST.length,
          data: this.VALIDATI_I_II_ATTI_VALIDATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_I_II_ATTI_ASSOCIATI: {
        return of({
          totalItems: this.VALIDATI_I_II_ATTI_ASSOCIATI_LIST.length,
          data: this.VALIDATI_I_II_ATTI_ASSOCIATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_III_IV_ATTI_VALIDATI: {
        return of({
          totalItems: this.VALIDATI_III_IV_ATTI_VALIDATI_LIST.length,
          data: this.VALIDATI_III_IV_ATTI_VALIDATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_III_IV_ATTI_ASSOCIATI: {
        return of({
          totalItems: this.VALIDATI_III_IV_ATTI_ASSOCIATI_LIST.length,
          data: this.VALIDATI_III_IV_ATTI_ASSOCIATI_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_BOZZA: {
        return of({
          totalItems: this.INSERZIONISTI_BOZZA_LIST.length,
          data: this.INSERZIONISTI_BOZZA_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_RIFIUTATI: {
        return of({
          totalItems: this.INSERZIONISTI_RIFIUTATI_LIST.length,
          data: this.INSERZIONISTI_RIFIUTATI_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_INVIATI: {
        return of({
          totalItems: this.INSERZIONISTI_INVIATI_LIST.length,
          data: this.INSERZIONISTI_INVIATI_LIST,
        });
      }
      case AttoSearchType.CERCA_ATTO: {
        return of({
          totalItems: this.CERCA_ATTO_LIST.length,
          data: this.CERCA_ATTO_LIST,
        });
      }
      default: {
        return of({
          totalItems: 0,
          data: [],
        });
      }
    }
  }

  // #region MOCK DATA

  NONVALIDATI_I_II_CERCA_TUTTI_LIST = [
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

  CERCA_ATTO_LIST = [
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

  NONVALIDATI_I_II_BOZZA_LIST = [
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

  NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST = [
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

  NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST = [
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

  NONVALIDATI_I_II_DDR_ODR_143_LIST = [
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

  NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST = [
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

  NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE_LIST = [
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

  NONVALIDATI_I_II_DPGR_OPGR_143_OGGETTO_DA_VALIDARE_LIST = [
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

  NONVALIDATI_III_IV_BOZZA_LIST = [];
  NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE_LIST = [];
  NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE_LIST = [];
  NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE_LIST = [];
  VALIDATI_I_II_ATTI_VALIDATI_LIST = [];
  VALIDATI_I_II_ATTI_ASSOCIATI_LIST = [];
  VALIDATI_III_IV_ATTI_VALIDATI_LIST = [];
  VALIDATI_III_IV_ATTI_ASSOCIATI_LIST = [];
  INSERZIONISTI_BOZZA_LIST = [];
  INSERZIONISTI_RIFIUTATI_LIST = [];
  INSERZIONISTI_INVIATI_LIST = [];

  storicoAtti: StoricoAtto[] = [
    {
      codiceInterno: 1054,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1054,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'RICEZIONE_ATTO',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1055,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'MODIFICA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1055,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'VALIDAZIONE',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Validato',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1056,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'ASSOCIAZIONE',
      statoPrecedende: 'Validato',
      statoSuccessivo: 'Associato',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1056,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'PUBBLICAZIONE',
      statoPrecedende: 'Associato',
      statoSuccessivo: 'Pubblicato',
      responsabile: 'Mario Rossi',
    },
    {
      codiceInterno: 1057,
      dataOperazione: new Date('2024-11-25T10:30:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Anna Verdi',
    },
    {
      codiceInterno: 1057,
      dataOperazione: new Date('2024-11-25T10:35:00'),
      operazione: 'RIFIUTA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Rifiutato',
      responsabile: 'Anna Verdi',
    },
    {
      codiceInterno: 1058,
      dataOperazione: new Date('2024-11-25T11:00:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Luca Neri',
    },
    {
      codiceInterno: 1058,
      dataOperazione: new Date('2024-11-25T11:05:00'),
      operazione: 'ELIMINA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Eliminato',
      responsabile: 'Luca Neri',
    },
  ];

  // #endregion MOCK DATA
}
