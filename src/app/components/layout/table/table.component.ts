/* eslint-disable @typescript-eslint/no-explicit-any */
import { NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, TemplateRef } from '@angular/core';

import { Paginator } from '../paginator/models/paginator.view';
import { PaginatorComponent } from '../paginator/paginator.component';
import { SelectPosition } from './models/select-position.type';
import { TableColumn } from './models/table-column.type';
import { TableViewService } from './providers/table-view.service';

@Component({
  selector: 'app-table',
  imports: [UpperCasePipe, NgTemplateOutlet, PaginatorComponent],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  providers: [TableViewService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  columns = input.required<TableColumn[] | undefined>();
  data = input.required<any[]>();
  totalCount = input.required<number>();
  actionsTemplate = input<TemplateRef<unknown> | null>(null);
  clickableRows = input<boolean>(false);
  dblClickableRows = input<boolean>(false);
  labelOperazioni = input<string>('OPERAZIONI');
  pagination = input<boolean>(true);
  footerActionsTemplate = input<TemplateRef<unknown> | null>(null);
  clickedRow = output<any>();
  dblClickedRow = output<any>();
  paginatorChange = output<Paginator>();

  headings = computed(() => this.#viewService.getHeadings(this.columns()));

  readonly #viewService = inject(TableViewService);

  //#region SELECTION
  selectable = input<boolean>(false);
  selectPosition = input<SelectPosition>('end');
  elementDiscriminator = input<string>('id');
  selectedItems: any[] = [];
  //#endregion
  sorting?: string;

  isSelected(row: any): boolean {
    return this.selectedItems.some((item) => item[this.elementDiscriminator()] === row[this.elementDiscriminator()]);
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

  getSelectedItems(): any[] {
    return this.selectedItems;
  }

  resetSelection(): void {
    this.selectedItems = [];
  }
}
