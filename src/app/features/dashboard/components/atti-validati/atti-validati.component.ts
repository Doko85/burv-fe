import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { DashboardHttpService } from '@providers/services/http/dashboard-http.service';

import { Component, DestroyRef, inject, Input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';

import { map } from 'rxjs';

import { DashboardAttiValidatiViewService } from './services/atti-validati-view.service';

@Component({
  selector: 'app-atti-validati',
  imports: [DashboardInserzioniComponent, RouterLink],
  templateUrl: './atti-validati.component.html',
  styleUrl: './atti-validati.component.scss',
  providers: [DashboardAttiValidatiViewService],
})
export default class AttiValidatiComponent implements OnInit {
  @Input() data!: DashboardDataItem;

  readonly #viewService = inject(DashboardAttiValidatiViewService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #httpService = inject(DashboardHttpService);
  readonly #router = inject(Router);

  cards_inserzioni: ActionCardConfig[] | undefined;
  cards_parte_I_II: ActionCardConfig[] | undefined;
  cards_parte_III_IV: ActionCardConfig[] | undefined;

  footerI_II = viewChild('footerI_IITpl', { read: TemplateRef });
  footerIII_IV = viewChild('footerIII_IVTpl', { read: TemplateRef });

  ngOnInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data, this.footerI_II()!, this.footerIII_IV()!);
  }

  handleClick(key: DashboardDataItemKey | string): void {
    switch (key) {
      case 'ATTI_PARTE_I_E_II':
      case 'ATTI_PARTE_III_E_IV': {
        const inserzioni$ = this.#httpService.dashboardData({ firstLevelKey: 2, secondLevelKey: key === 'ATTI_PARTE_I_E_II' ? 1 : 2 });
        inserzioni$
          .pipe(
            map((items) => items[0].items),
            takeUntilDestroyed(this.#destroyRef),
          )
          .subscribe((inserzioni) => {
            if (key === 'ATTI_PARTE_I_E_II') {
              this.cards_parte_I_II = this.#viewService.getCardsParteI_II(inserzioni[0]);
              this.cards_parte_III_IV = undefined;
            } else {
              this.cards_parte_III_IV = this.#viewService.getCardsParteIII_IV(inserzioni[0]);
              this.cards_parte_I_II = undefined;
            }
          });
        break;
      }
      case 'ATTI_VALIDATI': {
        this.#router.navigateByUrl('validati-I-II/validati');
        break;
      }
      case 'ATTI_ASSOCIATI': {
        this.#router.navigateByUrl('validati-I-II/associati');
        break;
      }
    }

    // if (key === 'ATTI_PARTE_I_E_II') {
    //   const inserzioni = this.data.items?.find((i) => i.key === 'ATTI_PARTE_I_E_II');
    //   this.cards_parte_I_II = this.#viewService.getCardsParteI_II(inserzioni!);
    //   this.cards_parte_III_IV = undefined;
    // } else if (key === 'ATTI_PARTE_III_E_IV') {
    //   const inserzioni = this.data.items?.find((i) => i.key === 'ATTI_PARTE_III_E_IV');
    //   this.cards_parte_III_IV = this.#viewService.getCardsParteIII_IV(inserzioni!);
    //   this.cards_parte_I_II = undefined;
    // }
  }
}
