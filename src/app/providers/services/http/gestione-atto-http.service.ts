import { ATTO_INTEGRALE } from '@data/atto-integrale';
import { MATERIA } from '@data/materia';
import { SOTTOSCRIVENTE } from '@data/sottoscrivente';
import { TIPI_ATTO } from '@data/tipi-atto';
import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GestioneAttoHttpService {
  getTypes(): Observable<ListItem[]> {
    return of(TIPI_ATTO.sort((a, b) => +a.code - +b.code));
  }

  getMateria(): Observable<ListItem[]> {
    return of(MATERIA);
  }

  getAttoIntegrale(): Observable<ListItem[]> {
    return of(ATTO_INTEGRALE);
  }

  getSottoscrivente(): Observable<ListItem[]> {
    return of(SOTTOSCRIVENTE);
  }
}
