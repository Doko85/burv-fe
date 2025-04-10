import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Nv12BozzaViewService } from './services/nv12-bozza.view.service';

@Component({
  selector: 'app-nv12-bozza',
  imports: [TableComponent, ReactiveFormsModule, DatePipe],
  templateUrl: './nv12-bozza.component.html',
  styleUrl: './nv12-bozza.component.scss',
  providers: [Nv12BozzaViewService],
})
export default class Nv12BozzaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12BozzaViewService);
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  bollettinoDelPersonaleTpl = viewChild('bollettinoDelPersonaleTpl', { read: TemplateRef });

  columns?: TableColumn[];

  form!: FormGroup;

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData();
    this.form = this.#viewService.getEmptyForm();
    if (resultTable) {
      this.tableData = resultTable.data;
    }

    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.bollettinoDelPersonaleTpl()!);
  }

  onPageChanged(paginator: Paginator) {
    console.log(paginator);
  }

  cerca() {
    console.log(this.form);
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  associaAlPersonale() {
    console.log('associaAlPersonale');
  }

  modifica(row: AttoResponse): void {
    console.log('modifica', row);
  }
  valida(row: AttoResponse): void {
    console.log('valida', row);
  }
  elimina(row: AttoResponse): void {
    console.log('elimina', row);
  }
  anteprimaPdf(row: AttoResponse): void {
    console.log('anteprimaPdf', row);
  }
  anteprimaHtml(row: AttoResponse): void {
    console.log('anteprimaHtml', row);
  }
  consultaStorico(row: AttoResponse): void {
    console.log('consultaStorico', row);
  }

  validaSelezionati() {
    console.log('validaSelezionati');
  }

  rifiutaSelezionati() {
    console.log('rifiutaSelezionati');
  }
}
