import { AfterViewInit, Component, EventEmitter, inject, Output, TemplateRef, ViewChild } from '@angular/core';
import { ActionCardComponent } from '@features/dashboard/components/action-card/action-card.component';
import { ActionCardConfig } from '@features/dashboard/components/action-card/models/action-card-config.type';
import { DashboardInserzioniViewService } from '@features/dashboard/components/dashboard-inserzioni/services/dashboard-inserzioni-view.service';

@Component({
  selector: 'app-dashboard-insersioni',
  imports: [ActionCardComponent],
  templateUrl: './dashboard-inserzioni.component.html',
  styleUrl: './dashboard-inserzioni.component.scss'
})
export class DashboardInsersioniComponent implements AfterViewInit {
  @Output() clicked: EventEmitter<number> = new EventEmitter<number>();
  @ViewChild('searchTpl', {read: TemplateRef}) searchTpl!: TemplateRef<unknown>; 
  @ViewChild('addTpl', {read: TemplateRef}) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(DashboardInserzioniViewService);

  cards: Array<ActionCardConfig> = [];

  ngAfterViewInit(): void {
    this.cards = this.#viewService.getCards(this.searchTpl, this.addTpl);
  }
}