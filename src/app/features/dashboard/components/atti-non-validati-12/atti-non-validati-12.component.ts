import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AttiNonValidati12ViewService } from './services/atti-non-validati-12-view.service';

@Component({
  selector: 'app-atti-non-validati-12',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-non-validati-12.component.html',
  styleUrl: './atti-non-validati-12.component.scss',
  providers: [AttiNonValidati12ViewService],
})
export default class AttiNonValidati12Component implements OnInit {
  readonly #router = inject(Router);
  readonly #viewService = inject(AttiNonValidati12ViewService);

  @Input() data!: DashboardDataItem;
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCards(this.data.items[0]);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'BOZZA': {
        this.#router.navigateByUrl('/non-validati-I-II/atti-in-bozza');
        break;
      }
      case 'DGR_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dgr-da-validare');
        break;
      }
      case 'DPGR_OPGR_143_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dpgr-opgr-143');
        break;
      }
      case 'DDR_ODR_143': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-odr-integrali-143');
        break;
      }
      case 'DDR_ODR_INTEGRALI_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-odr-integrali-da-validare');
        break;
      }
      case 'DDR_ODR_OGGETTO_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-odr-in-solo-oggetto-da-validare');
        break;
      }
      case 'DPGR_OPGR_143_OGGETTO_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dpgr-opgr-143-solo-oggetto-da-validare');
        break;
      }
    }
  }
}
