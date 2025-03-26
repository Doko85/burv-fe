import { UpperCasePipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, output, TemplateRef, viewChild } from '@angular/core';
import { TableColumn } from './models/table-column.type';
import { TableViewService } from './providers/table-view.service';

function fromNumberToArray(value: number): number[] {
  return [...Array(value).keys()].map((i) => i + 1);
}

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
  actionsTemplate = input<TemplateRef<unknown> | null>(null);
  clickableRows = input<boolean>(false);
  dblClickableRows = input<boolean>(false);
  selectable = input<boolean>(false);
  clicked = output<any>();
  dblClicked = output<any>();

  // headers = viewChild('appTableHeadings', { read: TemplateRef });
  headings = computed(() => this.#viewService.getHeadings(this.columns()));

  readonly #viewService = inject(TableViewService);

  //#region PAGINATION
  page = input<number>(1);
  pageSize = input<number>(10);
  pageSizeOptions = input<number[]>([50, 100, 200, 500]);
  maxVisiblePages = input<number>(5);
  pages = computed(() => fromNumberToArray(this.maxVisiblePages()));
  pageChanged = output<number>();
  //#endregion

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

  tentativeAction(event: Event, row: any): void {
    event.stopPropagation();
    console.log('tentativeAction', row);
  }
}
