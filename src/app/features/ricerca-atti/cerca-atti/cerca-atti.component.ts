import { ModalComponent } from '@components/layout/modal/modal.component';
import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { CercaAttiViewService } from '@features/ricerca-atti/cerca-atti/services/cerca-atti.view.service';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { ConsultaStoricoComponent } from '../components/consulta-storico/consulta-storico.component';
import { RifiutaAttoComponent } from '../components/rifiuta-atto/rifiuta-atto.component';
import { RifiutaAtto } from '../models/rifiuta-atto-request';

@Component({
  selector: 'app-cerca-atti',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, ModalComponent, RifiutaAttoComponent, ConsultaStoricoComponent],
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
  rifiutaOpen = false;
  consultaStoricoOpen = false;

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

  openValida(row: AttoResponse): void {
    console.log('valida', row);
    this.attoModal = row;
    this.validaOpen = true;
  }

  confermaValidazione() {
    // logica di eliminazione dell'atto
    this.closeModal();
  }

  openElimina(row: AttoResponse): void {
    console.log('elimina', row);
    this.attoModal = row;
    this.eliminaOpen = true;
  }

  confermaEliminazione() {
    // logica di eliminazione dell'atto
    this.closeModal();
  }

  openRifiuta(row: AttoResponse): void {
    this.attoModal = row;
    this.rifiutaOpen = true;
  }

  confermaRifiuta(rifiutaAtto: RifiutaAtto) {
    console.log('confermaRifiuta', rifiutaAtto);
    this.closeModal();
  }

  openConsultaStorico(row: AttoResponse): void {
    this.attoModal = row;
    this.consultaStoricoOpen = true;
  }

  closeModal() {
    this.validaOpen = false;
    this.rifiutaOpen = false;
    this.eliminaOpen = false;
    this.consultaStoricoOpen = false;
    this.attoModal = undefined;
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

  anteprimaPdf(row: AttoResponse): void {
    console.log('anteprimaPdf', row);
  }
  anteprimaHtml(row: AttoResponse): void {
    console.log('anteprimaHtml', row);
  }
  validaSelezionati() {
    console.log('validaSelezionati');
  }
  rifiutaSelezionati() {
    console.log('rifiutaSelezionati');
  }
}
