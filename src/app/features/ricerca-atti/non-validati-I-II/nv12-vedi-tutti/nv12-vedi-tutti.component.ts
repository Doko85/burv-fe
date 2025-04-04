import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Nv12VediTuttiViewService } from './services/nv12-vedi-tutti.view.service';

@Component({
  selector: 'app-nv12-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, DatePipe],
  templateUrl: './nv12-vedi-tutti.component.html',
  styleUrl: './nv12-vedi-tutti.component.scss',
  providers: [Nv12VediTuttiViewService],
})
export default class Nv12VediTuttiComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12VediTuttiViewService);
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  form!: FormGroup;

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData();
    this.form = this.#viewService.getEmptyForm();
    if (resultTable) {
      this.tableData = resultTable.data;
    }

    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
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

  cerca() {
    console.log(this.form);
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  associa() {
    console.log('associa');
  }

  rifiuta() {
    console.log('rifiuta');
  }
}
