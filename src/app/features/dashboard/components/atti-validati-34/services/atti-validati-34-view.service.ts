import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable } from '@angular/core';

@Injectable()
export class AttiValidati34ViewService {
  getCards(data: DashboardDataItem): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'ATTI_VALIDATI',
        title: 'atti validati',
        count: data?.items.find((i) => i.key === 'ATTI_VALIDATI')?.count || 0,
        classes: 'bg-green',
      },
      {
        key: 'ATTI_ASSOCIATI',
        title: 'atti associati',
        count: data?.items.find((i) => i.key === 'ATTI_ASSOCIATI')?.count || 0,
        classes: 'bg-green',
      },
    ];
    return cards;
  }
}
