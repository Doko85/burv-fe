import { ConsultaStoricoRequest } from '@features/ricerca-atti/components/consulta-storico/models/consulta-storico-request.type';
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
  getStoricoAtto(consultaStoricoRequest: ConsultaStoricoRequest): Observable<GridData<StoricoAtto>> {
    console.log(consultaStoricoRequest);
    return of({
      totalItems: 12,
      data: [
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
      ],
    });
  }
}
