import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';

import { RicercaAttiViewService } from './cerca-atti/services/ricerca-atti.view.service';
import { FiltriAttiComponent } from './components/filtri-atti/filtri-atti.component';
import { AttoResponse } from './models/atto-response';

@Component({
  selector: 'app-ricerca-atti',
  imports: [TableComponent, FiltriAttiComponent, DatePipe],
  templateUrl: './ricerca-atti.component.html',
  styleUrl: './ricerca-atti.component.scss',
  providers: [RicercaAttiViewService],
})
export default class RicercaAttiComponent implements AfterViewInit {
  readonly #viewService = inject(RicercaAttiViewService);
  // paginator: Paginator = new Paginator();
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData('');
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
