import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';
import { DashboardBollettiniType, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, input, signal, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { DashboardBurvViewService } from '../dashboard-burv/services/dashboard-burv-view.service';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [DashboardBollettiniComponent],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss',
  providers: [DashboardBurvViewService],
})
export default class GestioneBollettiniComponent implements AfterViewInit {
  bollettini = input<DashboardBollettiniType[]>([]);
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(DashboardBurvViewService);
  readonly #router = inject(Router);
  cards_bollettini = signal<ActionCardConfig[] | undefined>(undefined);

  ngAfterViewInit(): void {
    if (this.bollettini()) {
      this.cards_bollettini.set(this.#viewService.getCardsBollettini(this.bollettini(), this.searchTpl, this.addTpl));
    }
  }

  handleClick(key: DashboardDataItemKey | string) {
    if (key === 'BOZZA' || key === 'DA_CONFERMARE' || key === 'DA_FIRMARE' || key === 'FIRMATI' || key === 'PUBBLICATI' || key === 'cerca-bollettino') {
      const state = key === 'BOZZA' ? 9 : key === 'DA_CONFERMARE' ? 14 : key === 'DA_FIRMARE' ? 15 : key === 'FIRMATI' ? 16 : key === 'PUBBLICATI' ? 11 : null;
      this.#router.navigate(['/cerca-bollettino'], { queryParams: { state } });
    }
    if (key === 'inserimento-bollettino') {
      this.#router.navigateByUrl('/Bollettino/Composizione');
    }
  }
}
