import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardData, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { DashboardBurvViewService } from './services/dashboard-burv-view.service';

@Component({
  selector: 'app-dashboard-burv',
  imports: [DashboardInserzioniComponent, DashboardBollettiniComponent, RouterModule],
  templateUrl: './dashboard-burv.component.html',
  styleUrl: './dashboard-burv.component.scss',
  providers: [DashboardBurvViewService],
})
export default class DashboardBurvComponent implements AfterViewInit {
  @Input() data!: DashboardData;
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(DashboardBurvViewService);
  cards_inserzioni: ActionCardConfig[] | undefined;
  cards_bollettini: ActionCardConfig[] | undefined;

  ngAfterViewInit(): void {
    if (this.data?.inserzioni) {
      this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data, this.searchTpl, this.addTpl);
    }
    if (this.data?.bollettini) {
      this.cards_bollettini = this.#viewService.getCardsBollettini(this.data, this.searchTpl, this.addTpl);
    }
  }

  handleClick(key: DashboardDataItemKey | string) {
    if (key === 'VALIDATI') {
      this.#router.navigateByUrl('/atti-validati');
    }
    if (key === 'NON_VALIDATI') {
      this.#router.navigateByUrl('/atti-non-validati');
    }
    if (key === 'inserimento-atto') {
      this.#router.navigateByUrl(key);
    }
    if (key === 'CERCA_ATTI') {
      this.#router.navigateByUrl('/cerca-atto');
    }
  }
}
