import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AttiValidati12ViewService } from './services/atti-validati-12-view.service';

@Component({
  selector: 'app-atti-validati-12',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-validati-12.component.html',
  styleUrl: './atti-validati-12.component.scss',
  providers: [AttiValidati12ViewService],
})
export default class AttiValidati12Component implements OnInit {
  readonly #router = inject(Router);
  readonly #viewService = inject(AttiValidati12ViewService);

  @Input() data!: DashboardDataItem;
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCards(this.data.items[0]);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'ATTI_VALIDATI': {
        this.#router.navigateByUrl('validati-I-II/validati');
        break;
      }
      case 'ATTI_ASSOCIATI': {
        this.#router.navigateByUrl('validati-I-II/associati');
        break;
      }
    }
  }
}
