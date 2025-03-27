import { UpperCasePipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, output, TemplateRef } from '@angular/core';
import { TableColumn } from './models/table-column.type';
import { TableViewService } from './providers/table-view.service';
import { SelectPosition } from './models/select-position.type';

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
export class TableComponent implements OnInit {
  columns = input.required<TableColumn[] | undefined>();
  data = input.required<any[]>();
  actionsTemplate = input<TemplateRef<unknown> | null>(null);
  clickableRows = input<boolean>(false);
  dblClickableRows = input<boolean>(false);
  clickedRow = output<any>();
  dblClickedRow = output<any>();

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
  
  //#region SELECTION
  selectable = input<boolean>(false);
  selectPosition = input<SelectPosition>('end');
  elementDiscriminator = input<string>('id');
  selectedItems: any[] = [];
  //#endregion

  ngOnInit(): void {
    console.log(this.data());
  }

  handleRowSelection({ target }: Event, row: any): void {
    if (this.selectable()) {
      if ((target as HTMLInputElement).checked) {
        this.selectedItems.push(row);
      } else {
        this.selectedItems = this.selectedItems.filter((item) => item[this.elementDiscriminator()] !== row[this.elementDiscriminator()]);
      }
    }
  }

  selectAll({ target }: Event): void {
    if (this.selectable()) {
      if ((target as HTMLInputElement).checked) {
        this.selectedItems.push(...this.data());
      } else {
        this.selectedItems = [];
      }
    }
  }
}
