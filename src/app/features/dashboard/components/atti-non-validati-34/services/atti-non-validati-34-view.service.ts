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
        classes: 'bg-olive-green',
      },
      {
        key: 'ATTI_PARTE_III_DA_VALIDARE',
        title: 'atti parte III',
        count: data?.items.find((i) => i.key === 'ATTI_PARTE_III_DA_VALIDARE')?.count || 0,
        classes: 'bg-dark-green',
      },
      {
        key: 'ATTI_PARTE_IV_DA_VALIDARE',
        title: 'atti parte IV',
        count: data?.items.find((i) => i.key === 'ATTI_PARTE_IV_DA_VALIDARE')?.count || 0,
        classes: 'bg-dark-green',
      },
      {
        key: 'AVVISI_PRESIDENTE_DA_VALIDARE',
        title: 'avvisi del presidente',
        count: data?.items.find((i) => i.key === 'AVVISI_PRESIDENTE_DA_VALIDARE')?.count || 0,
        classes: 'bg-green-yellow',
      },
    ];
    return cards;
  }
}
