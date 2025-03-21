import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardInserzioniComponent } from '@features/dashboard/shared/dashboard-inserzioni/dashboard-inserzioni.component';
import { DashboardData, DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { DashboardInserzionistiViewService } from './services/dashboard-inserzionisti-view.service';

@Component({
  selector: 'app-dashboard-inserzionisti',
  imports: [DashboardInserzioniComponent],
  templateUrl: './dashboard-inserzionisti.component.html',
  styleUrl: './dashboard-inserzionisti.component.scss',
  providers: [DashboardInserzionistiViewService]
})
export default class DashboardInserzionistiComponent implements AfterViewInit {
  @Input() data!: DashboardData;
  @ViewChild('searchTpl', {read: TemplateRef}) searchTpl!: TemplateRef<unknown>; 
  @ViewChild('addTpl', {read: TemplateRef}) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(DashboardInserzionistiViewService);
  cards_inserzioni: Array<ActionCardConfig> | undefined;
  
  ngAfterViewInit(): void {
    this.cards_inserzioni = this.#viewService.getCardsInserzioni(this.data, this.searchTpl, this.addTpl);
  }

  handleClick(key: DashboardDataItemKey) {
    console.log(key)
    if (key === 'VALIDATI') {
      this.#router.navigateByUrl('/atti-validati');
    }
    if (key === 'NON_VALIDATI') {
      this.#router.navigateByUrl('/atti-non-validati');
    }
  }

}
