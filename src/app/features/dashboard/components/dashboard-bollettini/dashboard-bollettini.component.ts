import { AfterViewInit, Component, EventEmitter, inject, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { ActionCardComponent } from '@features/dashboard/components/action-card/action-card.component';
import { ActionCardConfig } from '@features/dashboard/components/action-card/models/action-card-config.type';
import { DashboardBollettiniViewService } from '@features/dashboard/components/dashboard-bollettini/services/dashboard-bollettini-view.service';
import { BollettiniType } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-dashboard-bollettini',
  imports: [ActionCardComponent],
  templateUrl: './dashboard-bollettini.component.html',
  styleUrl: './dashboard-bollettini.component.scss',
  providers: [DashboardBollettiniViewService]
})
export class DashboardBollettiniComponent implements AfterViewInit {
  @Input() bollettini: Record<BollettiniType, number> | undefined;
  @Output() clicked: EventEmitter<number> = new EventEmitter<number>();
  @ViewChild('searchTpl', {read: TemplateRef}) searchTpl!: TemplateRef<unknown>; 
  @ViewChild('addTpl', {read: TemplateRef}) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(DashboardBollettiniViewService);

  cards: Array<ActionCardConfig> = [];

  ngAfterViewInit(): void {
    const cards = this.#viewService.getCards(this.searchTpl, this.addTpl);
    this.cards = cards.map(c => {
      const data = Object.entries(this.bollettini!).find(([key]) => key === c.key);
      return {
        ...c,
        count: data ? data[1] : 0 
      }
    });
  }
}
