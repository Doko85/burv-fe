import { Component, EventEmitter, Input, Output, TemplateRef, ViewChild } from '@angular/core';
import { ActionCardComponent } from '@features/dashboard/components/action-card/action-card.component';
import { DashboardData } from '@models/types/dashboard-data.type';

@Component({
  selector: 'app-dashboard-bollettino',
  imports: [ActionCardComponent],
  templateUrl: './dashboard-bollettini.component.html',
  styleUrl: './dashboard-bollettini.component.scss',
})
export class DashboardBollettinoComponent {
  @Input() data!: DashboardData;
  @Output() clicked: EventEmitter<number> = new EventEmitter<number>();
  @ViewChild('searchTpl', { read: TemplateRef }) searchTpl!: TemplateRef<unknown>;
  @ViewChild('addTpl', { read: TemplateRef }) addTpl!: TemplateRef<unknown>;
}
