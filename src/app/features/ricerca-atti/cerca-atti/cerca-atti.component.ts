import { ModalComponent } from '@components/layout/modal/modal.component';
import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { CercaAttiViewService } from '@features/ricerca-atti/cerca-atti/services/cerca-atti.view.service';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cerca-atti',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, ModalComponent],
  templateUrl: './cerca-atti.component.html',
  styleUrl: './cerca-atti.component.scss',
  providers: [CercaAttiViewService],
})
export default class CercaAttiComponent implements AfterViewInit {
  readonly #viewService = inject(CercaAttiViewService);
  tableData: AttoResponse[] = this.#viewService.getData();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  form!: FormGroup;

  attoModal?: AttoResponse;
  validaOpen = false;
  eliminaOpen = false;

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

  valida(row: AttoResponse): void {
    this.attoModal = row;
    console.log(row);
    this.validaOpen = true;
  }

  confermaValidazione() {
    // logica di eliminazione dell'atto
    this.closeModal();
  }

  delete(row: AttoResponse): void {
    this.attoModal = row;
    console.log(row);
    this.eliminaOpen = true;
  }

  confermaAEliminazione() {
    // logica di eliminazione dell'atto
    this.closeModal();
  }

  closeModal() {
    this.validaOpen = false;
    this.eliminaOpen = false;
    this.attoModal = undefined;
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
