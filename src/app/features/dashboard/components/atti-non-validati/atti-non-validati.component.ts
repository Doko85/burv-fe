import { Component, inject, Input } from '@angular/core';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardAttiNonValidatiViewService } from './services/atti-non-validati-view.service';
import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardData, DashboardDataItemKey } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-atti-non-validati',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-non-validati.component.html',
  styleUrl: './atti-non-validati.component.scss',
  providers: [DashboardAttiNonValidatiViewService]
})
export default class AttiNonValidatiComponent {
  @Input() data!: DashboardData;

  readonly #viewService = inject(DashboardAttiNonValidatiViewService);
  cards_inserzioni: Array<ActionCardConfig> | undefined;
  cards_parte_I_II: Array<ActionCardConfig> | undefined;
  cards_parte_III_IV: Array<ActionCardConfig> | undefined;

  ngOnInit(): void {
    // this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data);
  }

  handleClick(key: DashboardDataItemKey): void {
    if (key === 'ATTI_PARTE_I_II') {
      this.cards_parte_I_II = this.#viewService.getCardsParteI_II(this.data);
      this.cards_parte_III_IV = undefined;
    }
    else {
      this.cards_parte_III_IV = this.#viewService.getCardsParteIII_IV(this.data);
      this.cards_parte_I_II = undefined;
    }
  }
}
