import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AttoHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  // getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>>{
  //     return this.#http.post<GridData<StoricoAtto>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/GetStoricoAtto`, consultaStoricoRequest);
  // }

  // getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>>{
  //     return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atto/CercaAtto`, cercaAttoRequest);
  // }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>> {
    return of({
      totalCount: this.storicoAtti.length,
      values: this.storicoAtti,
    });
  }

  getTariffario(): Observable<TariffarioGenericoAtto> {
    return this.#http.get<TariffarioGenericoAtto>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetTariffario`);
  }

  getCercaAtto(cercaAttoRequest: CercaAttoRequest): Observable<GridData<AttoResponse>> {
    return this.#http.post<GridData<AttoResponse>>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Atti/GetAttiAsync`, cercaAttoRequest);
    console.log('getCercaAtto', cercaAttoRequest);
    switch (cercaAttoRequest.attoSearchType) {
      // case AttoSearchType.NONVALIDATI_I_II_TUTTI: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_TUTTI_LIST.length,
      //     values: this.NONVALIDATI_I_II_TUTTI_LIST,
      //   });
      // }
      case AttoSearchType.NONVALIDATI_I_II_BOZZA: {
        // return of({
        //   totalCount: this.NONVALIDATI_I_II_BOZZA_LIST.length,
        //   values: this.NONVALIDATI_I_II_BOZZA_LIST,
        // });
      }
      // case AttoSearchType.NONVALIDATI_I_II_DGR_DA_VALIDARE: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST.length,
      //     values: this.NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST,
      //   });
      // }
      // case AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST.length,
      //     values: this.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST,
      //   });
      // }
      // case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_143: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DDR_ODR_143_LIST.length,
      //     values: this.NONVALIDATI_I_II_DDR_ODR_143_LIST,
      //   });
      // }
      // case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST.length,
      //     values: this.NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST,
      //   });
      // }
      // case AttoSearchType.NONVALIDATI_I_II_DDR_ODR_dsOggettoTxt_DA_VALIDARE: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DDR_ODR_dsOggettoTxt_DA_VALIDARE_LIST.length,
      //     values: this.NONVALIDATI_I_II_DDR_ODR_dsOggettoTxt_DA_VALIDARE_LIST,
      //   });
      // }
      // case AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_dsOggettoTxt_DA_VALIDARE: {
      //   return of({
      //     totalCount: this.NONVALIDATI_I_II_DPGR_OPGR_143_dsOggettoTxt_DA_VALIDARE_LIST.length,
      //     values: this.NONVALIDATI_I_II_DPGR_OPGR_143_dsOggettoTxt_DA_VALIDARE_LIST,
      //   });
      // }
      case AttoSearchType.NONVALIDATI_III_IV_BOZZA: {
        return of({
          totalCount: this.NONVALIDATI_III_IV_BOZZA_LIST.length,
          values: this.NONVALIDATI_III_IV_BOZZA_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE: {
        return of({
          totalCount: this.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE_LIST.length,
          values: this.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE: {
        return of({
          totalCount: this.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE_LIST.length,
          values: this.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE: {
        return of({
          totalCount: this.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE_LIST.length,
          values: this.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE_LIST,
        });
      }
      case AttoSearchType.VALIDATI_I_II_ATTI_VALIDATI: {
        return of({
          totalCount: this.VALIDATI_I_II_ATTI_VALIDATI_LIST.length,
          values: this.VALIDATI_I_II_ATTI_VALIDATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_I_II_ATTI_ASSOCIATI: {
        return of({
          totalCount: this.VALIDATI_I_II_ATTI_ASSOCIATI_LIST.length,
          values: this.VALIDATI_I_II_ATTI_ASSOCIATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_III_IV_ATTI_VALIDATI: {
        return of({
          totalCount: this.VALIDATI_III_IV_ATTI_VALIDATI_LIST.length,
          values: this.VALIDATI_III_IV_ATTI_VALIDATI_LIST,
        });
      }
      case AttoSearchType.VALIDATI_III_IV_ATTI_ASSOCIATI: {
        return of({
          totalCount: this.VALIDATI_III_IV_ATTI_ASSOCIATI_LIST.length,
          values: this.VALIDATI_III_IV_ATTI_ASSOCIATI_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_BOZZA: {
        return of({
          totalCount: this.INSERZIONISTI_BOZZA_LIST.length,
          values: this.INSERZIONISTI_BOZZA_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_RIFIUTATI: {
        return of({
          totalCount: this.INSERZIONISTI_RIFIUTATI_LIST.length,
          values: this.INSERZIONISTI_RIFIUTATI_LIST,
        });
      }
      case AttoSearchType.INSERZIONISTI_INVIATI: {
        return of({
          totalCount: this.INSERZIONISTI_INVIATI_LIST.length,
          values: this.INSERZIONISTI_INVIATI_LIST,
        });
      }
      // case AttoSearchType.CERCA_ATTO: {
      //   return of({
      //     totalCount: this.CERCA_ATTO_LIST.length,
      //     values: this.CERCA_ATTO_LIST,
      //   });
      // }
      default: {
        return of({
          totalCount: 0,
          values: [],
        });
      }
    }
  }

  // #region MOCK DATA

  NONVALIDATI_I_II_TUTTI_LIST = [
    {
      numAtto: '001',
      dataAtto: new Date('2025-01-10'),
      dataInvioAtto: new Date('2025-01-12'),
      dsTipoAtto: 'Delibera',
      struttura: 'Dipartimento Finanze',
      dsdsOggettoTxtTxt: 'Approvazione piano regionale trasporti',
      idAtto: 1001,
      stato: 'Pubblicato',
    },
    {
      numAtto: '002',
      dataAtto: new Date('2025-01-15'),
      dataInvioAtto: new Date('2025-01-16'),
      dsTipoAtto: 'Ordinanza',
      struttura: 'Settore Ambiente',
      dsOggettoTxt: 'Emergenza smog: limitazioni traffico',
      idAtto: 1002,
      stato: 'Bozza',
    },
    {
      numAtto: '003',
      dataAtto: new Date('2025-01-20'),
      dataInvioAtto: new Date('2025-01-21'),
      dsTipoAtto: 'Determina',
      struttura: 'Servizi Sociali',
      dsOggettoTxt: 'Finanziamenti per servizi scolastici',
      idAtto: 1003,
      stato: 'Approvato',
    },
    {
      numAtto: '004',
      dataAtto: new Date('2025-01-25'),
      dataInvioAtto: new Date('2025-01-27'),
      dsTipoAtto: 'Delibera',
      struttura: 'Ufficio Tecnico',
      dsOggettoTxt: 'Lavori di riqualificazione urbana',
      idAtto: 1004,
      stato: 'Revocato',
    },
    {
      numAtto: '005',
      dataAtto: new Date('2025-02-01'),
      dataInvioAtto: new Date('2025-02-03'),
      dsTipoAtto: 'Ordinanza',
      struttura: 'Area Cultura',
      dsOggettoTxt: 'Programmazione eventi primavera 2025',
      idAtto: 1005,
      stato: 'Pubblicato',
    },
    {
      numAtto: '006',
      dataAtto: new Date('2025-02-06'),
      dataInvioAtto: new Date('2025-02-07'),
      dsTipoAtto: 'Determina',
      struttura: 'Direzione Sanità',
      dsOggettoTxt: 'Acquisto materiale sanitario',
      idAtto: 1006,
      stato: 'Approvato',
    },
    {
      numAtto: '007',
      dataAtto: new Date('2025-02-10'),
      dataInvioAtto: new Date('2025-02-12'),
      dsTipoAtto: 'Delibera',
      struttura: 'Edilizia Scolastica',
      dsOggettoTxt: 'Piano interventi scuole primarie',
      idAtto: 1007,
      stato: 'Bozza',
    },
    {
      numAtto: '008',
      dataAtto: new Date('2025-02-14'),
      dataInvioAtto: new Date('2025-02-16'),
      dsTipoAtto: 'Ordinanza',
      struttura: 'Polizia Locale',
      dsOggettoTxt: 'Chiusura strade per eventi sportivi',
      idAtto: 1008,
      stato: 'Pubblicato',
    },
    {
      numAtto: '009',
      dataAtto: new Date('2025-02-20'),
      dataInvioAtto: new Date('2025-02-21'),
      dsTipoAtto: 'Determina',
      struttura: 'Risorse Umane',
      dsOggettoTxt: 'Concorso per personale tecnico',
      idAtto: 1009,
      stato: 'Approvato',
    },
    {
      numAtto: '010',
      dataAtto: new Date('2025-02-25'),
      dataInvioAtto: new Date('2025-02-28'),
      dsTipoAtto: 'Delibera',
      struttura: 'Servizi Informatici',
      dsOggettoTxt: 'Aggiornamento sistemi informatici',
      idAtto: 1010,
      stato: 'Pubblicato',
    },
  ];

  CERCA_ATTO_LIST = [
    {
      idAtto: 1001,
      struttura: 'Dipartimento Finanze',
      enteInserzionista: 'Regione Veneto',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      dataAtto: new Date('2025-01-15'),
      dataInvioAtto: new Date('2025-01-18'),
      numAtto: '1',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1002,
      struttura: 'Settore Ambiente',
      enteInserzionista: 'Comune di Padova',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Limitazione traffico veicolare nei mesi invernali',
      dataAtto: new Date('2025-02-10'),
      dataInvioAtto: new Date('2025-02-11'),
      numAtto: '12',
      stato: 'Bozza',
    },
    {
      idAtto: 1003,
      struttura: 'Servizi Sociali',
      enteInserzionista: 'Comune di Verona',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Contributi alle famiglie numerose',
      dataAtto: new Date('2025-03-05'),
      dataInvioAtto: new Date('2025-03-06'),
      numAtto: '205',
      stato: 'Approvato',
    },
    {
      idAtto: 1004,
      struttura: 'Ufficio Tecnico',
      enteInserzionista: 'Provincia di Vicenza',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Interventi di manutenzione stradale',
      dataAtto: new Date('2025-03-20'),
      dataInvioAtto: new Date('2025-03-21'),
      numAtto: '78',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1005,
      struttura: 'Area Cultura',
      enteInserzionista: 'Regione Veneto',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Programmazione eventi culturali estivi',
      dataAtto: new Date('2025-04-02'),
      dataInvioAtto: new Date('2025-04-03'),
      numAtto: '44',
      stato: 'Revocato',
    },
    {
      idAtto: 1006,
      struttura: 'Direzione Sanità',
      enteInserzionista: 'ASL Venezia',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Acquisto dispositivi di protezione individuale',
      dataAtto: new Date('2025-01-25'),
      dataInvioAtto: new Date('2025-01-26'),
      numAtto: '301',
      stato: 'Approvato',
    },
    {
      idAtto: 1007,
      struttura: 'Edilizia Scolastica',
      enteInserzionista: 'Comune di Treviso',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: "Ristrutturazione scuola primaria 'Manzoni'",
      dataAtto: new Date('2025-05-10'),
      dataInvioAtto: new Date('2025-05-11'),
      numAtto: '91',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1008,
      struttura: 'Polizia Locale',
      enteInserzionista: 'Unione Comuni Dolomiti',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Chiusura strade per evento sportivo',
      dataAtto: new Date('2025-06-12'),
      dataInvioAtto: new Date('2025-06-13'),
      numAtto: '150',
      stato: 'Bozza',
    },
    {
      idAtto: 1009,
      struttura: 'Risorse Umane',
      enteInserzionista: 'Comune di Belluno',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Assunzione personale a tempo determinato',
      dataAtto: new Date('2025-02-18'),
      dataInvioAtto: new Date('2025-02-19'),
      numAtto: '32',
      stato: 'Approvato',
    },
    {
      idAtto: 1010,
      struttura: 'Servizi Informatici',
      enteInserzionista: 'Provincia di Rovigo',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Aggiornamento sistemi informatici provinciali',
      dataAtto: new Date('2025-03-30'),
      dataInvioAtto: new Date('2025-04-01'),
      numAtto: '67',
      stato: 'Pubblicato',
    },
  ];

  NONVALIDATI_I_II_BOZZA_LIST = [
    {
      idAtto: 1001,
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      dataAtto: new Date('2025-01-15'),
      numAtto: '1',
      bollettinoDelPersonale: true,
      stato: 'Approvato',
    },
    {
      idAtto: 1002,
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Limitazione traffico veicolare nei mesi invernali',
      dataAtto: new Date('2025-02-10'),
      numAtto: '12',
      bollettinoDelPersonale: false,
      stato: 'Bozza',
    },
    {
      idAtto: 1003,
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Erogazione fondi per iniziative giovanili',
      dataAtto: new Date('2025-03-05'),
      numAtto: '205',
      bollettinoDelPersonale: false,
      stato: 'Approvato',
    },
    {
      idAtto: 1004,
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Interventi di manutenzione stradale',
      dataAtto: new Date('2025-03-20'),
      numAtto: '78',
      bollettinoDelPersonale: true,
      stato: 'Pubblicato',
    },
    {
      idAtto: 1005,
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Programmazione eventi culturali estivi',
      dataAtto: new Date('2025-04-02'),
      numAtto: '44',
      bollettinoDelPersonale: false,
      stato: 'Revocato',
    },
    {
      idAtto: 1006,
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Acquisto dispositivi di protezione individuale',
      dataAtto: new Date('2025-01-25'),
      numAtto: '301',
      bollettinoDelPersonale: true,
      stato: 'Approvato',
    },
    {
      idAtto: 1007,
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: "Ristrutturazione scuola primaria 'Manzoni'",
      dataAtto: new Date('2025-05-10'),
      numAtto: '91',
      bollettinoDelPersonale: false,
      stato: 'Pubblicato',
    },
    {
      idAtto: 1008,
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Chiusura strade per evento sportivo',
      dataAtto: new Date('2025-06-12'),
      numAtto: '150',
      bollettinoDelPersonale: false,
      stato: 'Bozza',
    },
    {
      idAtto: 1009,
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Assunzione personale a tempo determinato',
      dataAtto: new Date('2025-02-18'),
      numAtto: '32',
      bollettinoDelPersonale: true,
      stato: 'Approvato',
    },
    {
      idAtto: 1010,
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Aggiornamento sistemi informatici provinciali',
      dataAtto: new Date('2025-03-30'),
      numAtto: '67',
      bollettinoDelPersonale: false,
      stato: 'Pubblicato',
    },
  ];

  NONVALIDATI_I_II_DGR_DA_VALIDARE_LIST = [
    {
      idAtto: 1001,
      dsTipoAttoPubblicazione: 'Integrale',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      dataAtto: new Date('2025-01-15'),
      numAtto: '1',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1002,
      dsTipoAttoPubblicazione: 'Solo dsOggettoTxt',
      dsOggettoTxt: 'Aggiornamento regolamento edilizio',
      dataAtto: new Date('2025-01-22'),
      numAtto: '2',
      stato: 'Bozza',
    },
    {
      idAtto: 1003,
      dsTipoAttoPubblicazione: 'Integrale',
      dsOggettoTxt: 'Contributi per iniziative culturali',
      dataAtto: new Date('2025-01-30'),
      numAtto: '3',
      stato: 'Approvato',
    },
    {
      idAtto: 1004,
      dsTipoAttoPubblicazione: 'Solo dsOggettoTxt',
      dsOggettoTxt: 'Piano triennale opere pubbliche',
      dataAtto: new Date('2025-02-05'),
      numAtto: '4',
      stato: 'Revocato',
    },
    {
      idAtto: 1005,
      dsTipoAttoPubblicazione: 'Integrale',
      dsOggettoTxt: 'Delibera di approvazione bilancio consuntivo',
      dataAtto: new Date('2025-02-12'),
      numAtto: '5',
      stato: 'Approvato',
    },
    {
      idAtto: 1006,
      dsTipoAttoPubblicazione: 'Solo dsOggettoTxt',
      dsOggettoTxt: 'Aggiornamento piano rifiuti',
      dataAtto: new Date('2025-02-18'),
      numAtto: '6',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1007,
      dsTipoAttoPubblicazione: 'Integrale',
      dsOggettoTxt: 'Nomina commissione esaminatrice',
      dataAtto: new Date('2025-02-25'),
      numAtto: '7',
      stato: 'Bozza',
    },
    {
      idAtto: 1008,
      dsTipoAttoPubblicazione: 'Solo dsOggettoTxt',
      dsOggettoTxt: 'Adozione variante al piano regolatore',
      dataAtto: new Date('2025-03-01'),
      numAtto: '8',
      stato: 'Approvato',
    },
    {
      idAtto: 1009,
      dsTipoAttoPubblicazione: 'Integrale',
      dsOggettoTxt: 'Approvazione convenzione intercomunale',
      dataAtto: new Date('2025-03-10'),
      numAtto: '9',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1010,
      dsTipoAttoPubblicazione: 'Solo dsOggettoTxt',
      dsOggettoTxt: 'Proroga termini bando contributi',
      dataAtto: new Date('2025-03-15'),
      numAtto: '10',
      stato: 'Revocato',
    },
  ];

  NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE_LIST = [
    {
      idAtto: 1001,
      dsTipoAtto: 'DPGR',
      dsOggettoTxt: 'Approvazione piano sanitario regionale',
      dataAtto: new Date('2025-01-10'),
      numAtto: '101',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1002,
      dsTipoAtto: 'OPGR',
      dsOggettoTxt: 'Misure straordinarie per emergenza climatica',
      dataAtto: new Date('2025-01-15'),
      numAtto: '102',
      stato: 'Bozza',
    },
    {
      idAtto: 1003,
      dsTipoAtto: 'DPGR',
      dsOggettoTxt: 'Nomina direttore generale ASL',
      dataAtto: new Date('2025-01-20'),
      numAtto: '103',
      stato: 'Approvato',
    },
    {
      idAtto: 1004,
      dsTipoAtto: 'OPGR',
      dsOggettoTxt: 'Chiusura scuole per emergenza neve',
      dataAtto: new Date('2025-01-25'),
      numAtto: '104',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1005,
      dsTipoAtto: 'DPGR',
      dsOggettoTxt: 'Definizione nuovo assetto territoriale',
      dataAtto: new Date('2025-01-28'),
      numAtto: '105',
      stato: 'Revocato',
    },
    {
      idAtto: 1006,
      dsTipoAtto: 'OPGR',
      dsOggettoTxt: 'Limitazioni alla circolazione per inquinamento',
      dataAtto: new Date('2025-02-02'),
      numAtto: '106',
      stato: 'Bozza',
    },
    {
      idAtto: 1007,
      dsTipoAtto: 'DPGR',
      dsOggettoTxt: 'Approvazione regolamento edilizio regionale',
      dataAtto: new Date('2025-02-07'),
      numAtto: '107',
      stato: 'Approvato',
    },
    {
      idAtto: 1008,
      dsTipoAtto: 'OPGR',
      dsOggettoTxt: 'Contenimento della fauna selvatica',
      dataAtto: new Date('2025-02-12'),
      numAtto: '108',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1009,
      dsTipoAtto: 'DPGR',
      dsOggettoTxt: 'Piano regionale trasporti pubblici',
      dataAtto: new Date('2025-02-18'),
      numAtto: '109',
      stato: 'Approvato',
    },
    {
      idAtto: 1010,
      dsTipoAtto: 'OPGR',
      dsOggettoTxt: 'Interventi straordinari per la sanità',
      dataAtto: new Date('2025-02-25'),
      numAtto: '110',
      stato: 'Revocato',
    },
  ];

  NONVALIDATI_I_II_DDR_ODR_143_LIST = [
    {
      idAtto: 1001,
      struttura: 'Dipartimento Finanze',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      dataAtto: new Date('2025-01-15'),
      numAtto: '1',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1002,
      struttura: 'Settore Ambiente',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Aggiornamento regolamento ambientale',
      dataAtto: new Date('2025-01-20'),
      numAtto: '2',
      stato: 'Approvato',
    },
    {
      idAtto: 1003,
      struttura: 'Servizi Sociali',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Contributi alle famiglie',
      dataAtto: new Date('2025-01-25'),
      numAtto: '3',
      stato: 'Bozza',
    },
    {
      idAtto: 1004,
      struttura: 'Ufficio Tecnico',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Interventi di manutenzione strade provinciali',
      dataAtto: new Date('2025-01-30'),
      numAtto: '4',
      stato: 'Revocato',
    },
    {
      idAtto: 1005,
      struttura: 'Area Cultura',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Programmazione eventi primavera',
      dataAtto: new Date('2025-02-04'),
      numAtto: '5',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1006,
      struttura: 'Direzione Sanità',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Acquisto materiali sanitari',
      dataAtto: new Date('2025-02-09'),
      numAtto: '6',
      stato: 'Approvato',
    },
    {
      idAtto: 1007,
      struttura: 'Edilizia Scolastica',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Manutenzione edifici scolastici',
      dataAtto: new Date('2025-02-14'),
      numAtto: '7',
      stato: 'Bozza',
    },
    {
      idAtto: 1008,
      struttura: 'Polizia Locale',
      dsTipoAtto: 'Ordinanza',
      dsOggettoTxt: 'Chiusura temporanea vie urbane',
      dataAtto: new Date('2025-02-19'),
      numAtto: '8',
      stato: 'Pubblicato',
    },
    {
      idAtto: 1009,
      struttura: 'Risorse Umane',
      dsTipoAtto: 'Determina',
      dsOggettoTxt: 'Assunzione personale a tempo determinato',
      dataAtto: new Date('2025-02-24'),
      numAtto: '9',
      stato: 'Approvato',
    },
    {
      idAtto: 1010,
      struttura: 'Servizi Informatici',
      dsTipoAtto: 'Delibera',
      dsOggettoTxt: 'Aggiornamento sistema informativo',
      dataAtto: new Date('2025-03-01'),
      numAtto: '10',
      stato: 'Pubblicato',
    },
  ];

  NONVALIDATI_I_II_DDR_ODR_INTEGRALI_DA_VALIDARE_LIST = [
    {
      dsTipoAtto: 'Delibera',
      numAtto: '123',
      dataAtto: new Date('2025-01-15'),
      struttura: 'Dipartimento Finanze',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      idAtto: 1001,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '124',
      dataAtto: new Date('2025-01-20'),
      struttura: 'Settore Ambiente',
      dsOggettoTxt: 'Limitazioni traffico veicolare',
      idAtto: 1002,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '125',
      dataAtto: new Date('2025-01-25'),
      struttura: 'Servizi Sociali',
      dsOggettoTxt: 'Contributi per famiglie numerose',
      idAtto: 1003,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '126',
      dataAtto: new Date('2025-02-01'),
      struttura: 'Ufficio Tecnico',
      dsOggettoTxt: 'Manutenzione stradale',
      idAtto: 1004,
      stato: 'Revocato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '127',
      dataAtto: new Date('2025-02-08'),
      struttura: 'Area Cultura',
      dsOggettoTxt: 'Eventi culturali primavera 2025',
      idAtto: 1005,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '128',
      dataAtto: new Date('2025-02-12'),
      struttura: 'Direzione Sanità',
      dsOggettoTxt: 'Acquisto dispositivi di protezione',
      idAtto: 1006,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '129',
      dataAtto: new Date('2025-02-20'),
      struttura: 'Edilizia Scolastica',
      dsOggettoTxt: 'Interventi edilizi scuole elementari',
      idAtto: 1007,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '130',
      dataAtto: new Date('2025-03-01'),
      struttura: 'Polizia Locale',
      dsOggettoTxt: 'Chiusura strade per gara podistica',
      idAtto: 1008,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '131',
      dataAtto: new Date('2025-03-05'),
      struttura: 'Risorse Umane',
      dsOggettoTxt: 'Assunzione personale tecnico',
      idAtto: 1009,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '132',
      dataAtto: new Date('2025-03-10'),
      struttura: 'Servizi Informatici',
      dsOggettoTxt: 'Aggiornamento infrastruttura IT',
      idAtto: 1010,
      stato: 'Pubblicato',
    },
  ];

  NONVALIDATI_I_II_DDR_ODR_dsOggettoTxt_DA_VALIDARE_LIST = [
    {
      dsTipoAtto: 'Delibera',
      numAtto: '123',
      dataAtto: new Date('2025-01-15'),
      struttura: 'Dipartimento Finanze',
      dsOggettoTxt: 'Approvazione bilancio previsionale 2025',
      idAtto: 1001,
      bollettinoDelPersonale: true,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '124',
      dataAtto: new Date('2025-01-20'),
      struttura: 'Settore Ambiente',
      dsOggettoTxt: 'Regolamento gestione rifiuti urbani',
      idAtto: 1002,
      bollettinoDelPersonale: false,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '125',
      dataAtto: new Date('2025-01-25'),
      struttura: 'Servizi Sociali',
      dsOggettoTxt: 'Erogazione fondi per disabilità',
      idAtto: 1003,
      bollettinoDelPersonale: false,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '126',
      dataAtto: new Date('2025-02-01'),
      struttura: 'Ufficio Tecnico',
      dsOggettoTxt: 'Progetto viabilità urbana',
      idAtto: 1004,
      bollettinoDelPersonale: true,
      stato: 'Revocato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '127',
      dataAtto: new Date('2025-02-08'),
      struttura: 'Area Cultura',
      dsOggettoTxt: 'Piano eventi primavera',
      idAtto: 1005,
      bollettinoDelPersonale: true,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '128',
      dataAtto: new Date('2025-02-12'),
      struttura: 'Direzione Sanità',
      dsOggettoTxt: 'Acquisto materiale sanitario',
      idAtto: 1006,
      bollettinoDelPersonale: false,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '129',
      dataAtto: new Date('2025-02-20'),
      struttura: 'Edilizia Scolastica',
      dsOggettoTxt: 'Ristrutturazione plessi scolastici',
      idAtto: 1007,
      bollettinoDelPersonale: true,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '130',
      dataAtto: new Date('2025-03-01'),
      struttura: 'Polizia Locale',
      dsOggettoTxt: 'Chiusura strade per evento sportivo',
      idAtto: 1008,
      bollettinoDelPersonale: false,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '131',
      dataAtto: new Date('2025-03-05'),
      struttura: 'Risorse Umane',
      dsOggettoTxt: 'Concorso pubblico area tecnica',
      idAtto: 1009,
      bollettinoDelPersonale: true,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '132',
      dataAtto: new Date('2025-03-10'),
      struttura: 'Servizi Informatici',
      dsOggettoTxt: 'Aggiornamento server centrali',
      idAtto: 1010,
      bollettinoDelPersonale: false,
      stato: 'Pubblicato',
    },
  ];

  NONVALIDATI_I_II_DPGR_OPGR_143_dsOggettoTxt_DA_VALIDARE_LIST = [
    {
      dsTipoAtto: 'Delibera',
      numAtto: '001',
      dataAtto: new Date('2025-01-10'),
      dsOggettoTxt: 'Approvazione piano regionale trasporti',
      idAtto: 1001,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '002',
      dataAtto: new Date('2025-01-15'),
      dsOggettoTxt: 'Misure straordinarie emergenza climatica',
      idAtto: 1002,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '003',
      dataAtto: new Date('2025-01-20'),
      dsOggettoTxt: 'Contributi per attività culturali',
      idAtto: 1003,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '004',
      dataAtto: new Date('2025-01-25'),
      dsOggettoTxt: 'Aggiornamento piano edilizia scolastica',
      idAtto: 1004,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '005',
      dataAtto: new Date('2025-02-01'),
      dsOggettoTxt: 'Limitazioni traffico urbano',
      idAtto: 1005,
      stato: 'Revocato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '006',
      dataAtto: new Date('2025-02-06'),
      dsOggettoTxt: 'Assunzione personale tecnico',
      idAtto: 1006,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '007',
      dataAtto: new Date('2025-02-10'),
      dsOggettoTxt: 'Definizione nuovo piano urbanistico',
      idAtto: 1007,
      stato: 'Bozza',
    },
    {
      dsTipoAtto: 'Ordinanza',
      numAtto: '008',
      dataAtto: new Date('2025-02-14'),
      dsOggettoTxt: 'Chiusura temporanea per evento sportivo',
      idAtto: 1008,
      stato: 'Pubblicato',
    },
    {
      dsTipoAtto: 'Determina',
      numAtto: '009',
      dataAtto: new Date('2025-02-20'),
      dsOggettoTxt: 'Erogazione fondi straordinari',
      idAtto: 1009,
      stato: 'Approvato',
    },
    {
      dsTipoAtto: 'Delibera',
      numAtto: '010',
      dataAtto: new Date('2025-02-25'),
      dsOggettoTxt: 'Riorganizzazione struttura amministrativa',
      idAtto: 1010,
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
      idAtto: 1054,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1054,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'RICEZIONE_ATTO',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1055,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'MODIFICA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Bozza',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1055,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'VALIDAZIONE',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Validato',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1056,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'ASSOCIAZIONE',
      statoPrecedende: 'Validato',
      statoSuccessivo: 'Associato',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1056,
      dataOperazione: new Date('2024-11-25T09:00:00'),
      operazione: 'PUBBLICAZIONE',
      statoPrecedende: 'Associato',
      statoSuccessivo: 'Pubblicato',
      responsabile: 'Mario Rossi',
    },
    {
      idAtto: 1057,
      dataOperazione: new Date('2024-11-25T10:30:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Anna Verdi',
    },
    {
      idAtto: 1057,
      dataOperazione: new Date('2024-11-25T10:35:00'),
      operazione: 'RIFIUTA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Rifiutato',
      responsabile: 'Anna Verdi',
    },
    {
      idAtto: 1058,
      dataOperazione: new Date('2024-11-25T11:00:00'),
      operazione: 'CREAZIONE_ATTO',
      statoPrecedende: 'NA',
      statoSuccessivo: 'Bozza',
      responsabile: 'Luca Neri',
    },
    {
      idAtto: 1058,
      dataOperazione: new Date('2024-11-25T11:05:00'),
      operazione: 'ELIMINA',
      statoPrecedende: 'Bozza',
      statoSuccessivo: 'Eliminato',
      responsabile: 'Luca Neri',
    },
  ];

  // #endregion MOCK DATA
}
