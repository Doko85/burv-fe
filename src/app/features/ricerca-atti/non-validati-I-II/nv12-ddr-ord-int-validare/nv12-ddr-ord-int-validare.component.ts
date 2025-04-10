import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Nv12DdrOrdIntValidareViewService } from './services/nv12-ddr-ord-int-validare.view.service';

@Component({
  selector: 'app-nv12-ddr-ord-int-validare',
  imports: [TableComponent, ReactiveFormsModule, DatePipe],
  templateUrl: './nv12-ddr-ord-int-validare.component.html',
  styleUrl: './nv12-ddr-ord-int-validare.component.scss',
  providers: [Nv12DdrOrdIntValidareViewService],
})
export default class Nv12DdrOrdIntValidareComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12DdrOrdIntValidareViewService);
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  form!: FormGroup;

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData();
    this.form = this.#viewService.getEmptyForm();
    if (resultTable) {
      this.tableData = resultTable.data;
    }

    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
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
  consultaSotrico(row: AttoResponse): void {
    console.log('consultaSotrico', row);
  }

  validaSelezionati() {
    console.log('valida');
  }

  rifiutaSelezionati() {
    console.log('rifiuta');
  }
}
