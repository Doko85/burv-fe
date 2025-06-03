import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable, TemplateRef } from '@angular/core';

@Injectable()
export class DashboardAttiNonValidatiViewService {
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
        key: 'BOZZA',
        title: 'atti in bozza',
        count: data?.items.find((i) => i.key === 'BOZZA')?.count || 0,
        classes: 'bg-dark-blue',
      },
      {
        key: 'DGR_DA_VALIDARE',
        title: 'dgr da validare',
        count: data?.items.find((i) => i.key === 'DGR_DA_VALIDARE')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'DPGR_OPGR_143_DA_VALIDARE',
        title: 'dpgr/opgr integrali da 143 da validare',
        count: data?.items.find((i) => i.key === 'DPGR_OPGR_143_DA_VALIDARE')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'DDR_ODR_143',
        title: 'ddr/ord integrali da 143 da validare',
        count: data?.items.find((i) => i.key === 'DDR_ODR_143')?.count || 0,
        classes: 'bg-light-blue',
      },
      {
        key: 'DDR_ODR_INTEGRALI_DA_VALIDARE',
        title: 'ddr/odr integrali da validare',
        count: data?.items.find((i) => i.key === 'DDR_ODR_INTEGRALI_DA_VALIDARE')?.count || 0,
        classes: 'bg-light-blue',
      },
      {
        key: 'DDR_ORD_OGGETTO_DA_VALIDARE',
        title: 'ddr/odr solo oggetto da validare',
        count: data?.items.find((i) => i.key === 'DDR_ORD_OGGETTO_DA_VALIDARE')?.count || 0,
        classes: 'bg-light-blue',
      },
      {
        key: 'DPGR_OPGR_143_OGGETTO_DA_VALIDARE',
        title: 'dpgr/opgr da 143 solo oggetto da validare',
        count: data?.items.find((i) => i.key === 'DPGR_OPGR_143_OGGETTO_DA_VALIDARE')?.count || 0,
        classes: 'bg-blue',
      },
    ];
    return cards;
  }

  getCardsParteIII_IV(data: DashboardDataItem): ActionCardConfig[] {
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
