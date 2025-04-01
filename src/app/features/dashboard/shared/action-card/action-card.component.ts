import { NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { ActionCardConfig } from './models/action-card-config.type';

@Component({
  selector: 'app-action-card',
  imports: [NgTemplateOutlet, UpperCasePipe],
  templateUrl: './action-card.component.html',
  styleUrl: './action-card.component.scss',
})
export class ActionCardComponent {
  @Input() card!: ActionCardConfig;
  @Output() clicked: EventEmitter<void> = new EventEmitter<void>();
}
