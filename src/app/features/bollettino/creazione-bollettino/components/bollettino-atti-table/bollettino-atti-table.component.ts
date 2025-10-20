import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';
import { GridData } from '@models/types/grid-data.type';

import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, output, TemplateRef, viewChild } from '@angular/core';

import { AttoAssociabile } from '../../models/atto-associabile.type';
import { CreazioneBollettinoViewService } from '../../services/creazione-bollettino-view.service';

@Component({
  selector: 'app-bollettino-atti-table',
  imports: [DragDropModule, DatePipe],
  templateUrl: './bollettino-atti-table.component.html',
  styleUrl: './bollettino-atti-table.component.scss',
})
export class BollettinoAttiTableComponent {
  items = input.required<AttoAssociabile[]>();
  openAttoDetails = output<number>();
  readonly #viewService = inject(CreazioneBollettinoViewService);

  columns: TableColumn[] = [];
  searchTerm = '';
  selectedPt = 1;

  allItems: AttoAssociabile[] = [];
  selectedItems: GridData<AttoAssociabile> = {
    totalCount: 0,
    values: [],
  };

  bollettinoRequest: AttiAssociabiliRequest = {
    attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
  };

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });
  dataInsertAttoTpl = viewChild('dataInsertAttoTpl', { read: TemplateRef });

  filteredItems = computed(() => {
    //if (!this.searchTerm) return this.selectedItems.values;

    const lowerSearch = this.searchTerm.toLowerCase();

    const selectedItems = { values: [...this.selectedItems.values], totalCount: this.selectedItems.totalCount } as GridData<AttoAssociabile>;
    if (this.bollettinoRequest.attoAssociableSearchType) {
      selectedItems.values = [
        ...selectedItems.values.filter((item) => item.bollettinoAttiAssociablesSearchType === this.bollettinoRequest.attoAssociableSearchType),
      ];
      selectedItems.totalCount = selectedItems.values.length;
    }

    return selectedItems.values.filter(
      (item) =>
        item.oggetto?.toLowerCase().includes(lowerSearch) ||
        item.codInternoAtto?.toString().toLowerCase().includes(lowerSearch) ||
        item.numAtto?.toString().toLowerCase().includes(lowerSearch),
    );
  });

  getColumnsPt1(): void {
    this.columns = [...this.#viewService.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!), ...this.#viewService.getActionColumns()];
  }

  getColumnsPt2(): void {
    this.columns = [...this.#viewService.getColumnsPt2(this.dataInvioAttoTpl()!, this.dataInsertAttoTpl()!), ...this.#viewService.getActionColumns()];
  }

  moveUp(index: number): void {
    if (index <= 0) return;
    [this.selectedItems.values[index - 1], this.selectedItems.values[index]] = [this.selectedItems.values[index], this.selectedItems.values[index - 1]];
    this.updatePositions();
  }

  moveDown(index: number): void {
    if (index >= this.selectedItems.values.length - 1) return;
    [this.selectedItems.values[index + 1], this.selectedItems.values[index]] = [this.selectedItems.values[index], this.selectedItems.values[index + 1]];
    this.updatePositions();
  }

  onDrop(event: CdkDragDrop<AttoAssociabile[]>) {
    moveItemInArray(this.selectedItems.values, event.previousIndex, event.currentIndex);
    this.updatePositions();
  }

  updatePositions(): void {
    this.selectedItems.values = this.selectedItems.values.map((el, i) => ({ ...el, ordinamento: i }));
  }
}
