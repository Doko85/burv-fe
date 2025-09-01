import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { DashboardInserzionistiViewService } from './services/dashboard-inserzionisti-view.service';

@Component({
  selector: 'app-dashboard-inserzionisti',
  imports: [DashboardInserzioniComponent],
  templateUrl: './dashboard-inserzionisti.component.html',
  styleUrl: './dashboard-inserzionisti.component.scss',
  providers: [DashboardInserzionistiViewService],
})
export default class DashboardInserzionistiComponent implements AfterViewInit {
  @Input() inserzioni!: DashboardDataItem[];
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(DashboardInserzionistiViewService);
  cards_inserzioni: ActionCardConfig[] | undefined;

  ngAfterViewInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.inserzioni, this.searchTpl, this.addTpl);
  }

  handleClick(key: DashboardDataItemKey | string) {
    switch (key) {
      case 'BOZZA':
        this.#router.navigateByUrl('/non-validati-III-IV/atti-in-bozza');
        break;
      case 'INVIATI':
        this.#router.navigateByUrl('/inserzionista-inviati');
        break;
      case 'RIFIUTATI':
        this.#router.navigateByUrl('/inserzionista-rifiutati');
        break;
      case 'inserimento-atto':
        this.#router.navigateByUrl(key);
        break;
      default:
        this.#router.navigateByUrl('/inserzionista-cerca-atti');
        break;
    }
  }
}
