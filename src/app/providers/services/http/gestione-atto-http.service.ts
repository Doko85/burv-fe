import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestioneAttoHttpService {
  getTypes(): Observable<ListItem[]> {
    return of(
      (
        [
          { value: 1, description: 'Appalti', code: '160' },
          { value: 2, description: 'Atti di Enti Vari ', code: '200' },
          { value: 3, description: 'Avvisi', code: '180' },
          { value: 4, description: 'Avvisi di Rettifica', code: '210' },
          { value: 5, description: 'Circolari', code: '40' },
          { value: 6, description: 'Concorsi', code: '150' },
          { value: 7, description: 'Decreti', code: '70' },
          { value: 8, description: 'Deliberazioni del Consiglio Regionale', code: '120' },
          { value: 9, description: 'Deliberazioni della Giunta Regionale', code: '130' },
          { value: 10, description: 'Esiti di Gara', code: '170' },
          { value: 11, description: 'Leggi Regionali', code: '20' },
          { value: 12, description: 'Ordinanze', code: '90' },
          { value: 13, description: 'Referendum', code: '220' },
          { value: 14, description: 'Regolamenti', code: '30' },
          { value: 15, description: 'Sentenze ed Ordinanze', code: '140' },
          { value: 16, description: 'Leggi Regionali Statutarie', code: '10' },
          { value: 17, description: "Deliberazioni dell'Ufficio di Presidenza del Consiglio Regionale", code: '100' },
          { value: 18, description: 'Procedimenti VIA', code: '190' },
          { value: 19, description: 'Decreto del Presidente della Giunta regionale', code: '50' },
          { value: 20, description: 'Ordinanze del Presidente della Giunta regionale', code: '60' },
          { value: 21, description: 'Decreti del Difensore civico', code: '80' },
          { value: 22, description: 'Deliberazioni del Comitato Regionale per le Comunicazioni del Veneto', code: '110' },
          { value: 23, description: 'Procedura abilitativa semplificata (PAS)', code: '185' },
          { value: 24, description: 'Decreti del Presidente del Consiglio Regionale', code: '71' },
          { value: 25, description: 'Decreti dei Dirigenti Regionali', code: '72' },
          { value: 26, description: 'Decreti dei Dirigenti del Consiglio Regionale', code: '73' },
          { value: 27, description: 'Regolamenti della Giunta Regionale', code: '31' },
          { value: 28, description: 'Regolamenti del Consiglio Regionale', code: '32' },
        ] as ListItem[]
      ).sort((a, b) => +a.code - +b.code),
    );
  }
}
