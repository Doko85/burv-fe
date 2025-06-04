import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable, TemplateRef } from '@angular/core';

@Injectable()
export class DashboardAttiValidatiViewService {
  getCardsInserzioni(data: DashboardDataItem, footerI_II: TemplateRef<unknown>, footerIII_IV: TemplateRef<unknown>): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'ATTI_PARTE_I_E_II',
        title: 'atti parte I e II',
        count: data.items?.find((i) => i.key === 'ATTI_PARTE_I_E_II')?.count || 0,
        classes: 'bg-blue',
        footer: footerI_II,
      },
      {
        key: 'ATTI_PARTE_III_E_IV',
        title: 'atti parte III e IV',
        count: data.items?.find((i) => i.key === 'ATTI_PARTE_III_E_IV')?.count || 0,
        classes: 'bg-green',
        footer: footerIII_IV,
      },
    ];
    return cards;
  }

  getCardsParteI_II(data: DashboardDataItem): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'ATTI_VALIDATI',
        title: 'atti validati',
        count: data?.items.find((i) => i.key === 'ATTI_VALIDATI')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'ATTI_ASSOCIATI',
        title: 'atti associati',
        count: data?.items.find((i) => i.key === 'ATTI_ASSOCIATI')?.count || 0,
        classes: 'bg-blue',
      },
    ];
    return cards;
  }

  getCardsParteIII_IV(data: DashboardDataItem): ActionCardConfig[] {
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
