import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AttoResponse } from '@features/gestione-atto/ricerca-atti/models/atto-response';
import { DatePipe } from '@angular/common';
import { GrigliaAttiData, GrigliaAttiDataAction } from '@features/gestione-atto/ricerca-atti/models/gliglia-atti-data.type';

@Component({
  selector: 'app-griglia-atti',
  imports: [DatePipe],
  templateUrl: './griglia-atti.component.html',
  styleUrl: './griglia-atti.component.scss'
})
export class GrigliaAttiComponent {
  @Input() tableData: AttoResponse[] = [];
  @Output() click: EventEmitter<GrigliaAttiData> = new  EventEmitter<GrigliaAttiData>();

  action(actionType: GrigliaAttiDataAction, item: AttoResponse){
    this.click.emit({[actionType]: item });
  }
}
