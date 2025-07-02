import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AttiNonValidati34ViewService } from './services/atti-non-validati-34-view.service';

@Component({
  selector: 'app-atti-non-validati-34',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-non-validati-34.component.html',
  styleUrl: './atti-non-validati-34.component.scss',
  providers: [AttiNonValidati34ViewService],
})
export default class AttiNonValidati34Component implements OnInit {
  readonly #router = inject(Router);
  readonly #viewService = inject(AttiNonValidati34ViewService);

  @Input() data!: DashboardDataItem;
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCards(this.data.items[0]);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'BOZZA': {
        this.#router.navigateByUrl('non-validati-III-IV/atti-in-bozza');
        break;
      }
      case 'ATTI_PARTE_III_DA_VALIDARE': {
        this.#router.navigateByUrl('non-validati-III-IV/atti-da-validare-parte-3');
        break;
      }
      case 'ATTI_PARTE_IV_DA_VALIDARE': {
        this.#router.navigateByUrl('non-validati-III-IV/atti-da-validare-parte-4');
        break;
      }
      case 'AVVISI_PRESIDENTE_DA_VALIDARE': {
        this.#router.navigateByUrl('non-validati-III-IV/avvisi-del-presidente-da-validare');
        break;
      }
    }
  }
}
