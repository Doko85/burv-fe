import { Component, EventEmitter, input, Input, Output } from '@angular/core';
import { ActionCardComponent } from '../action-card/action-card.component';
import { ActionCardConfig } from '../action-card/models/action-card-config.type';
import { DashboardDataItemKey } from '@models/types/dashboard-data.type';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-inserzioni',
  imports: [ActionCardComponent, UpperCasePipe],
  templateUrl: './dashboard-inserzioni.component.html',
  styleUrl: './dashboard-inserzioni.component.scss',
})
export class DashboardInserzioniComponent {
  title = input<string>();
  @Input() cards: Array<ActionCardConfig> | undefined;
  @Output() clicked: EventEmitter<DashboardDataItemKey> = new EventEmitter<DashboardDataItemKey>();
}