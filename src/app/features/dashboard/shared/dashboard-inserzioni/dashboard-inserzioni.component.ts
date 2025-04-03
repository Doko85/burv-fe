import { DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, input, Output } from '@angular/core';

import { ActionCardComponent } from '../action-card/action-card.component';
import { ActionCardConfig } from '../action-card/models/action-card-config.type';

@Component({
  selector: 'app-dashboard-inserzioni',
  imports: [ActionCardComponent, UpperCasePipe],
  templateUrl: './dashboard-inserzioni.component.html',
  styleUrl: './dashboard-inserzioni.component.scss',
})
export class DashboardInserzioniComponent {
  title = input<string>();
  @Input() cards: ActionCardConfig[] | undefined;
  @Output() clicked: EventEmitter<DashboardDataItemKey | string> = new EventEmitter<DashboardDataItemKey | string>();
}
