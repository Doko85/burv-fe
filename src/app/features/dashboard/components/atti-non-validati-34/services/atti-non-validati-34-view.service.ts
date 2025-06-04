import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable } from '@angular/core';

@Injectable()
export class AttiNonValidati34ViewService {
  getCards(data: DashboardDataItem): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'BOZZA',
        title: 'atti in bozza',
        count: data?.items.find((i) => i.key.toUpperCase() === 'BOZZA')?.count || 0,
        classes: 'bg-dark-green',
      },
      {
        key: 'DA_VALIDARE_PARTE_III',
        title: 'atti da validare parte III',
        count: data?.items.find((i) => i.key === 'DA_VALIDARE_PARTE_III')?.count || 0,
        classes: 'bg-dark-green',
      },
      {
        key: 'DA_VALIDARE_PARTE_IV',
        title: 'atti da validare parte IV',
        count: data?.items.find((i) => i.key === 'DA_VALIDARE_PARTE_IV')?.count || 0,
        classes: 'bg-dark-green',
      },
      {
        key: 'PRESIDENTE_DA_VALIDARE',
        title: 'avvisi del presidente',
        count: data?.items.find((i) => i.key === 'PRESIDENTE_DA_VALIDARE')?.count || 0,
        classes: 'bg-dark-green',
      },
    ];
    return cards;
  }
}
