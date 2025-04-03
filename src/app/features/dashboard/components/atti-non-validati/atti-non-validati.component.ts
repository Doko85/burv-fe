import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit } from '@angular/core';

import { DashboardAttiNonValidatiViewService } from './services/atti-non-validati-view.service';

@Component({
  selector: 'app-atti-non-validati',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-non-validati.component.html',
  styleUrl: './atti-non-validati.component.scss',
  providers: [DashboardAttiNonValidatiViewService],
})
export default class AttiNonValidatiComponent implements OnInit {
  @Input() data!: DashboardDataItem;

  readonly #viewService = inject(DashboardAttiNonValidatiViewService);
  cards_inserzioni: ActionCardConfig[] | undefined;
  cards_parte_I_II: ActionCardConfig[] | undefined;
  cards_parte_III_IV: ActionCardConfig[] | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    if (key === 'ATTI_PARTE_I_II') {
      const inserzioni = this.data.items?.find((i) => i.key === 'ATTI_PARTE_I_II');
      this.cards_parte_I_II = this.#viewService.getCardsParteI_II(inserzioni!);
      this.cards_parte_III_IV = undefined;
    } else if (key === 'ATTI_PARTE_III_IV') {
      const inserzioni = this.data.items?.find((i) => i.key === 'ATTI_PARTE_III_IV');
      this.cards_parte_III_IV = this.#viewService.getCardsParteIII_IV(inserzioni!);
      this.cards_parte_I_II = undefined;
    }
  }
}
