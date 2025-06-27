import { GestioneInserzioniViewService } from '@features/dashboard/components/gestione-inserzioni/services/gestione-inserzioni-view.service';
import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey, DashboardDataKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gestione-inserzioni',
  imports: [DashboardInserzioniComponent],
  templateUrl: './gestione-inserzioni.component.html',
  styleUrl: './gestione-inserzioni.component.scss',
  providers: [GestioneInserzioniViewService],
})
export default class GestioneInserzioniComponent implements AfterViewInit {
  @Input({ transform: (value: Partial<Record<DashboardDataKey, DashboardDataItem[]>>) => value.inserzioni }) data!: DashboardDataItem[];
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(GestioneInserzioniViewService);
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngAfterViewInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data, this.searchTpl, this.addTpl);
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
