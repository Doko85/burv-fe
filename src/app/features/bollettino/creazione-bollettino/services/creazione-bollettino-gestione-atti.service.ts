import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';

import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { computed, Injectable, signal } from '@angular/core';

import { AttoAssociabile } from '../models/atto-associabile.type';

@Injectable({ providedIn: 'root' })
export class CreazioneBollettinoGestioneAttiService {
  atti = signal<AttoAssociabile[]>([]);
  filters = signal<{ attoSearchType: AttiAssociabiliSearch; term: string }>({ attoSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI, term: '' });
  filteredAtti = computed(() => {
    const filters = this.filters();
    const atti = structuredClone(this.atti());

    let items: AttoAssociabile[] = [];
    if (filters.attoSearchType) {
      items = [...atti.filter((item) => item.bollettinoAttiAssociablesSearchType === filters.attoSearchType)];
    }

    if (filters.term) {
      const lowerSearch = filters.term.toLowerCase();
      items = items.filter(
        (item) =>
          item.oggetto?.toLowerCase().includes(lowerSearch) ||
          item.codInternoAtto?.toString().toLowerCase().includes(lowerSearch) ||
          item.numAtto?.toString().toLowerCase().includes(lowerSearch),
      );
    }

    return [...items];
  });

  updateOrderProp(event: CdkDragDrop<AttoAssociabile[]>) {
    let atti = structuredClone(this.atti());
    moveItemInArray(atti, event.previousIndex, event.currentIndex);
    atti = atti.map((atto, index) => ({ ...atto, numOrdinamentoInBurv: index + 1 }));
    this.atti.set(atti);
  }
}
