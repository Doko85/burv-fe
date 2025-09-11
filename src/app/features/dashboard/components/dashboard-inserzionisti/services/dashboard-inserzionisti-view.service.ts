import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable, TemplateRef } from '@angular/core';

@Injectable()
export class DashboardInserzionistiViewService {
  getCardsInserzioni(inserzioni: DashboardDataItem[], searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        url: 'inserimento-atto',
        title: 'inserimento atto',
        classes: 'bg-light-green',
        content: addTpl,
      },
      {
        key: 'BOZZA',
        title: 'atti in bozza',
        count: inserzioni?.find((i) => i.key === 'BOZZA')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'RIFIUTATI',
        title: 'atti rifiutati',
        count: inserzioni?.find((i) => i.key === 'RIFIUTATI')?.count || 0,
        classes: 'bg-dimgrey',
      },
      {
        key: 'INVIATI',
        title: 'atti inviati',
        count: inserzioni?.find((i) => i.key === 'INVIATI')?.count || 0,
        classes: 'bg-orange',
      },
      {
        title: 'cerca atto',
        classes: 'bg-red',
        content: searchTpl,
      },
    ];
    return cards;
  }
}
