import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AttiValidati34ViewService } from './services/atti-validati-34-view.service';

@Component({
  selector: 'app-atti-validati-34',
  imports: [DashboardInserzioniComponent],
  templateUrl: './atti-validati-34.component.html',
  styleUrl: './atti-validati-34.component.scss',
  providers: [AttiValidati34ViewService],
})
export default class AttiValidati34Component implements OnInit {
  readonly #router = inject(Router);
  readonly #viewService = inject(AttiValidati34ViewService);

  @Input() data!: DashboardDataItem;
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCards(this.data.items[0]);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'ATTI_VALIDATI': {
        this.#router.navigateByUrl('validati-III-IV/validati');
        break;
      }
      case 'ATTI_ASSOCIATI': {
        this.#router.navigateByUrl('validati-III-IV/associati');
        break;
      }
    }
  }
}
