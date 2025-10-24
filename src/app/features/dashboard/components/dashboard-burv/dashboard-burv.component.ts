import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardBollettiniType, DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, input, signal, TemplateRef, ViewChild } from '@angular/core';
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
  inserzioni = input<DashboardDataItem[]>([]);
  bollettini = input<DashboardBollettiniType[]>([]);
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(DashboardBurvViewService);
  cards_inserzioni = signal<ActionCardConfig[] | undefined>(undefined);
  cards_bollettini = signal<ActionCardConfig[] | undefined>(undefined);

  ngAfterViewInit(): void {
    if (this.inserzioni) {
      this.cards_inserzioni.set(this.#viewService.getCardsInserzioni(this.inserzioni(), this.searchTpl, this.addTpl));
    }
    if (this.bollettini) {
      this.cards_bollettini.set(this.#viewService.getCardsBollettini(this.bollettini(), this.searchTpl, this.addTpl));
    }
  }

  handleClick(key: DashboardDataItemKey | string) {
    /* #region ATTI */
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
    /* #endregion */

    /* #region BOLLETTINI */
    if (key === 'BOZZA' || key === 'DA_CONFERMARE' || key === 'DA_FIRMARE' || key === 'FIRMATI' || key === 'PUBBLICATI' || key === 'cerca-bollettino') {
      const state = key === 'BOZZA' ? 9 : key === 'DA_CONFERMARE' ? 14 : key === 'DA_FIRMARE' ? 15 : key === 'FIRMATI' ? 16 : key === 'PUBBLICATI' ? 11 : null;
      this.#router.navigate(['/cerca-bollettino'], { queryParams: { state } });
    }
    if (key === 'inserimento-bollettino') {
      this.#router.navigateByUrl('/Bollettino/Composizione');
    }
    /* #endregion */
  }
}
