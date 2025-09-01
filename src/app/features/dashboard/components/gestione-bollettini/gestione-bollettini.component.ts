import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { GestioneBollettiniViewService } from './services/gestione-bollettini-view.service';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [DashboardBollettiniComponent],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss',
  providers: [GestioneBollettiniViewService],
})
export default class GestioneBollettiniComponent implements AfterViewInit {
  @Input() bollettini!: DashboardDataItem[];
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(GestioneBollettiniViewService);
  readonly #router = inject(Router);
  cards_bollettini: ActionCardConfig[] | undefined;

  ngAfterViewInit(): void {
    this.cards_bollettini = this.#viewService.getCardsBollettini(this.bollettini, this.searchTpl, this.addTpl);
  }

  handleClick(key: DashboardDataItemKey | string) {
    const state = key === 'BOZZA' ? 9 : key === 'DA_CONFERMARE' ? 14 : key === 'DA_FIRMARE' ? 15 : key === 'FIRMATI' ? 16 : key === 'PUBBLICATI' ? 11 : null;
    if (key === 'BOZZA' || key === 'DA_CONFERMARE' || key === 'DA_FIRMARE' || key === 'FIRMATI' || key === 'PUBBLICATI' || key === 'cerca-bollettino') {
      this.#router.navigate(['/cerca-bollettino'], { queryParams: { state } });
    }
    if (key === 'inserimento-bollettino') {
      this.#router.navigateByUrl('/Bollettino/Composizione');
    }
  }
}
