import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { ActionCardComponent } from '../action-card/action-card.component';
import { ActionCardConfig } from '../action-card/models/action-card-config.type';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-bollettini',
  imports: [ActionCardComponent, UpperCasePipe],
  templateUrl: './dashboard-bollettini.component.html',
  styleUrl: './dashboard-bollettini.component.scss'
})
export class DashboardBollettiniComponent{
  title = input<string>();
  @Input() cards: Array<ActionCardConfig> | undefined;
  @Output() clicked: EventEmitter<DashboardDataItemKey> = new EventEmitter<DashboardDataItemKey>();
}
