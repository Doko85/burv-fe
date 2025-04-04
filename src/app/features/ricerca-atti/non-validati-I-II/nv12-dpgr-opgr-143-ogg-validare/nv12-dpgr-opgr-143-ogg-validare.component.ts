import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Nv12DpgrOpgr143OggValidareViewService } from './services/nv12-dpgr-opgr-143-ogg-validare.view.service';

@Component({
  selector: 'app-nv12-dpgr-opgr-143-ogg-validare',
  imports: [TableComponent, ReactiveFormsModule, DatePipe],
  templateUrl: './nv12-dpgr-opgr-143-ogg-validare.component.html',
  styleUrl: './nv12-dpgr-opgr-143-ogg-validare.component.scss',
  providers: [Nv12DpgrOpgr143OggValidareViewService],
})
export default class Nv12DpgrOpgr143OggValidareComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12DpgrOpgr143OggValidareViewService);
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
