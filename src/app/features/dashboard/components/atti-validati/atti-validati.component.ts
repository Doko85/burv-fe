import { Component, inject, Input, OnInit } from '@angular/core';
import { DashboardAttiValidatiViewService } from './services/atti-validati-view.service';
import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardData, DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';

@Component({
  selector: 'app-atti-validati',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-validati.component.html',
  styleUrl: './atti-validati.component.scss',
  providers: [DashboardAttiValidatiViewService]
})
export default class AttiValidatiComponent implements OnInit{
  @Input() data!: DashboardDataItem;

  readonly #viewService = inject(DashboardAttiValidatiViewService);
  cards_inserzioni: Array<ActionCardConfig> | undefined;
  cards_parte_I_II: Array<ActionCardConfig> | undefined;
  cards_parte_III_IV: Array<ActionCardConfig> | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data);
  }

  handleClick(key: DashboardDataItemKey): void {
    if (key === 'ATTI_PARTE_I_II') {
      const inserzioni = this.data.items?.find(i => i.key === 'ATTI_PARTE_I_II');
      this.cards_parte_I_II = this.#viewService.getCardsParteI_II(inserzioni!);
      this.cards_parte_III_IV = undefined;
    }
    else if (key === 'ATTI_PARTE_III_IV') {
      const inserzioni = this.data.items?.find(i => i.key === 'ATTI_PARTE_III_IV');
      this.cards_parte_III_IV = this.#viewService.getCardsParteIII_IV(inserzioni!);
      this.cards_parte_I_II = undefined;
    }
  }
}
