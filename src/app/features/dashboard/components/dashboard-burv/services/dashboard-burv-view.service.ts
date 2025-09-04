import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniType, DashboardDataItem } from '@models/types/dashboard-data.type';

import { Injectable, TemplateRef } from '@angular/core';

@Injectable()
export class DashboardBurvViewService {
  getCardsInserzioni(inserzioni: DashboardDataItem[], searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'NON_VALIDATI',
        title: 'atti non validati',
        count: inserzioni?.find((i) => i.key === 'NON_VALIDATI')?.count || 0,
        classes: 'bg-blue',
      },
      {
        key: 'VALIDATI',
        title: 'atti validati',
        count: inserzioni?.find((i) => i.key === 'VALIDATI')?.count || 0,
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

  getCardsBollettini(bollettini: DashboardBollettiniType[], searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): ActionCardConfig[] {
    const cards: ActionCardConfig[] = [
      {
        key: 'BOZZA',
        title: 'bollettini in bozza',
        count: bollettini?.find((i) => i.statoDescr === 'Bozza')?.totalCount || 0,
        classes: 'bg-yellow',
      },
      {
        key: 'DA_CONFERMARE',
        title: 'bollettini da confermare',
        count: bollettini?.find((i) => i.statoDescr === 'Da confermare')?.totalCount || 0,
        classes: 'bg-blue',
      },
      {
        key: 'DA_FIRMARE',
        title: 'bollettini da firmare',
        count: bollettini?.find((i) => i.statoDescr === 'Disponibile per firma')?.totalCount || 0,
        classes: 'bg-light-blue',
      },
      {
        key: 'FIRMATI',
        title: 'bollettini firmati',
        count: bollettini?.find((i) => i.statoDescr === 'Firmato')?.totalCount || 0,
        classes: 'bg-green',
      },
      {
        key: 'PUBBLICATI',
        title: 'bollettini pubblicati',
        count: bollettini?.find((i) => i.statoDescr === 'Pubblicato online')?.totalCount || 0,
        classes: 'bg-grey',
      },
      {
        title: 'cerca bollettino',
        classes: 'bg-red',
        content: searchTpl,
        url: 'cerca-bollettino',
      },
      {
        title: 'creazione e composizione',
        classes: 'bg-light-green',
        content: addTpl,
        url: 'inserimento-bollettino',
      },
    ];
    return cards;
  }
}
