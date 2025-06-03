import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { DashboardHttpService } from '@providers/services/http/dashboard-http.service';

import { Component, DestroyRef, inject, Input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';

import { map } from 'rxjs';

import { DashboardAttiNonValidatiViewService } from './services/atti-non-validati-view.service';

@Component({
  selector: 'app-atti-non-validati',
  imports: [DashboardInserzioniComponent, RouterLink],
  templateUrl: './atti-non-validati.component.html',
  styleUrl: './atti-non-validati.component.scss',
  providers: [DashboardAttiNonValidatiViewService],
})
export default class AttiNonValidatiComponent implements OnInit {
  @Input() data!: DashboardDataItem;

  readonly #viewService = inject(DashboardAttiNonValidatiViewService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #router = inject(Router);
  readonly #httpService = inject(DashboardHttpService);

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
        const inserzioni$ = this.#httpService.dashboardData({ firstLevelKey: 1, secondLevelKey: key === 'ATTI_PARTE_I_E_II' ? 1 : 2 });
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
      case 'BOZZA': {
        this.#router.navigateByUrl('/non-validati-I-II/atti-in-bozza');
        break;
      }
      case 'DGR_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dgr-da-validare');
        break;
      }
      case 'DPGR_OPGR_143_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dpgr-opgr-143');
        break;
      }
      case 'DDR_ODR_143': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-odr-integrali-143');
        break;
      }
      case 'DDR_ODR_INTEGRALI_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-odr-integrali-da-validare');
        break;
      }
      case 'DDR_ORD_OGGETTO_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/ddr-ord-in-solo-oggetto-da-validare');
        break;
      }
      case 'DPGR_OPGR_143_OGGETTO_DA_VALIDARE': {
        this.#router.navigateByUrl('/non-validati-I-II/dpgr-opgr-143-solo-oggetto-da-validare');
        break;
      }
      case 'DA_VALIDARE_PARTE_III': {
        this.#router.navigateByUrl('non-validati-III-IV/atti-da-validare-parte-3');
        break;
      }
      case 'DA_VALIDARE_PARTE_IV': {
        this.#router.navigateByUrl('non-validati-III-IV/atti-da-validare-parte-4');
        break;
      }
    }
  }
}
