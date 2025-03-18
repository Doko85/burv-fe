import { AfterViewInit, Component, EventEmitter, inject, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { ActionCardComponent } from '@features/dashboard/components/action-card/action-card.component';
import { ActionCardConfig } from '@features/dashboard/components/action-card/models/action-card-config.type';
import { DashboardInserzioniViewService } from '@features/dashboard/components/dashboard-inserzioni/services/dashboard-inserzioni-view.service';
import { DashboardMode } from '@features/dashboard/models/dashboard-mode.type';

@Component({
  selector: 'app-dashboard-inserzioni',
  imports: [ActionCardComponent],
  templateUrl: './dashboard-inserzioni.component.html',
  styleUrl: './dashboard-inserzioni.component.scss',
  providers: [DashboardInserzioniViewService]
})
export class DashboardInserzioniComponent implements AfterViewInit {
  @Input() inserzioni: Record<string, number> | undefined;
  @Input() mode: DashboardMode = 'Dashboard';
  @Output() clicked: EventEmitter<number> = new EventEmitter<number>();
  @ViewChild('searchTpl', {read: TemplateRef}) searchTpl!: TemplateRef<unknown>; 
  @ViewChild('addTpl', {read: TemplateRef}) addTpl!: TemplateRef<unknown>;

  readonly #viewService = inject(DashboardInserzioniViewService);

  cards: Array<ActionCardConfig> | undefined;

  ngAfterViewInit(): void {
    const cards = this.#viewService.getCards(this.mode, this.searchTpl, this.addTpl);
    console.log(this.inserzioni);
    this.cards = cards.map(c => {
      const data = Object.entries(this.inserzioni!).find(([key]) => key === c.key);
      return {
        ...c,
        count: data ? data[1] : 0 
      }
    });
  }
}