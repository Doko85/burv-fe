import { UpperCasePipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, output, TemplateRef, viewChild } from '@angular/core';
import { TableColumn } from './models/table-column.type';
import { TableViewService } from './providers/table-view.service';

@Component({
  selector: 'app-table',
  imports: [UpperCasePipe, NgTemplateOutlet],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  providers: [TableViewService],
  changeDetection: ChangeDetectionStrategy.OnPush
})
// <TItem extends object> 
export class TableComponent implements OnInit {
  columns = input.required<TableColumn[] | undefined>();
  data = input.required<any[]>();
  selectable = input<boolean>(false);
  clicked = output<any>();
  dblClicked = output<any>();

  headers = viewChild('appTableHeadings', { read: TemplateRef });
  headings = computed(() => this.#viewService.getHeadings(this.columns()));

  readonly #viewService = inject(TableViewService);

  selectedItems: any[] = [];

  ngOnInit(): void {
    console.log(this.data());
  }

  handleRowSelection(row: any): void {
    if (this.selectable()) {
      const index = this.selectedItems.indexOf(row);
      if (index > -1) {
        this.selectedItems.splice(index, 1);
      } else {
        this.selectedItems.push(row);
      }
    }
  }

  selectAll(): void {
    if (this.selectable()) {
      
    }
  }

  // @Input() tableData: AttoResponse[] = [];
  // @Output() click: EventEmitter<GrigliaAttiData> = new  EventEmitter<GrigliaAttiData>();

  // action(actionType: GrigliaAttiDataAction, item: AttoResponse){
  //   this.click.emit({[actionType]: item });
  // }
}
