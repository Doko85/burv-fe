import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable, TemplateRef } from '@angular/core';

@Injectable()
export class GestioneInserzioniViewService {
  getCardsInserzioni(data: DashboardDataItem[], searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'NON_VALIDATI',
        title: 'atti non validati',
        count: data?.find((i) => i.key === 'NON_VALIDATI')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'VALIDATI',
        title: 'atti validati',
        count: data?.find((i) => i.key === 'VALIDATI')?.count || 0,
        classes: 'bg-green',
      },
      {
        key: 'CERCA_ATTI',
        title: 'cerca atto',
        classes: 'bg-red',
        content: searchTpl,
      },
      {
        title: 'inserimento atto',
        classes: 'bg-light-green',
        content: addTpl,
        url: 'inserimento-atto',
      },
    ];
    return cards;
  }
}
