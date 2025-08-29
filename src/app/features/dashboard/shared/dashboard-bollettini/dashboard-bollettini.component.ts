import { DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, input, Output } from '@angular/core';

import { ActionCardComponent } from '../action-card/action-card.component';
import { ActionCardConfig } from '../action-card/models/action-card-config.type';

@Component({
  selector: 'app-dashboard-bollettini',
  imports: [ActionCardComponent, UpperCasePipe],
  templateUrl: './dashboard-bollettini.component.html',
  styleUrl: './dashboard-bollettini.component.scss',
})
export class DashboardBollettiniComponent {
  title = input<string>();
  @Input() cards: ActionCardConfig[] | undefined;
  @Output() clicked: EventEmitter<DashboardDataItemKey | string> = new EventEmitter<DashboardDataItemKey | string>();
}
