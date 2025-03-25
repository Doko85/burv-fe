import { AfterViewInit, Component, inject, Input, TemplateRef, ViewChild } from '@angular/core';
import { DashboardDataItem, DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { GestioneBollettiniViewService } from './services/gestione-bollettini-view.service';
import { Router } from '@angular/router';
import { ActionCardConfig } from '@features/dashboard/shared/action-card/models/action-card-config.type';
import { DashboardBollettiniComponent } from '@features/dashboard/shared/dashboard-bollettini/dashboard-bollettini.component';

@Component({
  selector: 'app-gestione-bollettini',
  imports: [DashboardBollettiniComponent],
  templateUrl: './gestione-bollettini.component.html',
  styleUrl: './gestione-bollettini.component.scss',
  providers: [GestioneBollettiniViewService]
})
export default class GestioneBollettiniComponent implements AfterViewInit {
  @Input() data!: DashboardDataItem[];
  @ViewChild('searchTpl', {read: TemplateRef}) searchTpl!: TemplateRef<unknown>; 
  @ViewChild('addTpl', {read: TemplateRef}) addTpl!: TemplateRef<unknown>;

  readonly #router = inject(Router);
  readonly #viewService = inject(GestioneBollettiniViewService);
  cards_bollettini: Array<ActionCardConfig> | undefined;
  
  ngAfterViewInit(): void {
    this.cards_bollettini = this.#viewService.getCardsBollettini(this.data, this.searchTpl, this.addTpl);
  }

  handleClick(key: DashboardDataItemKey) {
    console.log(key);
  }
}
