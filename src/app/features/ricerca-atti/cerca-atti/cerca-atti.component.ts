import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { CercaAttiViewService } from '@features/ricerca-atti/cerca-atti/services/cerca-atti.view.service';
import { FiltriAttiComponent } from '@features/ricerca-atti/components/filtri-atti/filtri-atti.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';

@Component({
  selector: 'app-cerca-atti',
  imports: [TableComponent, FiltriAttiComponent, DatePipe],
  templateUrl: './cerca-atti.component.html',
  styleUrl: './cerca-atti.component.scss',
  providers: [CercaAttiViewService],
})
export default class CercaAttiComponent implements AfterViewInit {
  readonly #viewService = inject(CercaAttiViewService);
  // paginator: Paginator = new Paginator();
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData();
    if (resultTable) {
      this.tableData = resultTable.data;
      // this.paginator.totalItems = resultTable.totalItems;
    }

    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
  }

  onPageChanged(paginator: Paginator) {
    console.log(paginator);
  }

  edit(row: AttoResponse): void {
    alert('click edit' + JSON.stringify(row));
  }

  clicked(row: AttoResponse): void {
    alert('click' + JSON.stringify(row));
  }

  dblClicked(row: AttoResponse): void {
    alert('doppio click' + JSON.stringify(row));
  }
}
