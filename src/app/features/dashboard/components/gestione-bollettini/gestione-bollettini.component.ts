import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';
import { DashboardDataItem, DashboardDataItemKey, DashboardDataKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';

import { GestioneBollettiniViewService } from './services/gestione-bollettini-view.service';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [DashboardBollettiniComponent],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss',
  providers: [GestioneBollettiniViewService],
})
export default class GestioneBollettiniComponent implements AfterViewInit {
  @Input({ transform: (value: Partial<Record<DashboardDataKey, DashboardDataItem[]>>) => value.bollettini }) data!: DashboardDataItem[];
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(GestioneBollettiniViewService);
  cards_bollettini: ActionCardConfig[] | undefined;

  ngAfterViewInit(): void {
    this.cards_bollettini = this.#viewService.getCardsBollettini(this.data, this.searchTpl, this.addTpl);
  }

  handleClick(key: DashboardDataItemKey | string) {
    console.log(key);
  }
}
