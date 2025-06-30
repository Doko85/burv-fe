import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { Component, inject, Input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { DashboardAttiNonValidatiViewService } from './services/atti-non-validati-view.service';

@Component({
  selector: 'app-atti-non-validati',
  imports: [DashboardInserzioniComponent, RouterOutlet],
  templateUrl: './atti-non-validati.component.html',
  styleUrl: './atti-non-validati.component.scss',
  providers: [DashboardAttiNonValidatiViewService],
})
export default class AttiNonValidatiComponent implements OnInit {
  @Input() data!: DashboardDataItem;

  readonly #viewService = inject(DashboardAttiNonValidatiViewService);
  readonly #router = inject(Router);

  cards_inserzioni: ActionCardConfig[] | undefined;

  footerI_II = viewChild('footerI_IITpl', { read: TemplateRef });
  footerIII_IV = viewChild('footerIII_IVTpl', { read: TemplateRef });

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data, this.footerI_II()!, this.footerIII_IV()!);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'ATTI_PARTE_I_E_II': {
        this.#router.navigateByUrl('/atti-non-validati/atti-parte-I-II');
        break;
      }
      case 'ATTI_PARTE_III_E_IV': {
        this.#router.navigateByUrl('/atti-non-validati/atti-parte-III-IV');
        break;
      }
    }
  }

  redirectTo(route: string): void {
    this.#router.navigateByUrl(route);
  }
}
