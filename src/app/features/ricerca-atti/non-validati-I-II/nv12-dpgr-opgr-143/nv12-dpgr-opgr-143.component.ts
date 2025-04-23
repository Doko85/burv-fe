import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { Nv12DpgrOpgr143ViewService } from './services/nv12-dpgr-opgr-143.view.service';

@Component({
  selector: 'app-nv12-dpgr-opgr-143',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule],
  templateUrl: './nv12-dpgr-opgr-143.component.html',
  styleUrl: './nv12-dpgr-opgr-143.component.scss',
  providers: [Nv12DpgrOpgr143ViewService],
})
export default class Nv12DpgrOpgr143Component implements AfterViewInit {
  readonly #viewService = inject(Nv12DpgrOpgr143ViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];

  form!: FormGroup;

  readonly store = inject(Store);

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;

  pagingFilter?: PagingFilter;

  attoSearchType: AttoSearchType = AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.cerca();
  }
  onPageChanged(paginator: Paginator) {
    if (!this.pagingFilter) {
      this.pagingFilter = {};
    }
    this.pagingFilter.pageIndex = paginator.currentPage;
    this.pagingFilter.pageSize = paginator.pageSize;
    this.cerca();
  }

  getRequest(): CercaAttoRequest {
    return {
      attoSearchType: this.attoSearchType,
      idAtto: this.form.get('filter_codiceInterno')?.value,
      attoType: this.form.get('filter_tipologia')?.value,
      oggetto: this.form.get('filter_oggetto')?.value,
      numAtto: this.form.get('filter_numeroAtto')?.value,
      dataAtto: this.form.get('filter_dataAtto')?.value,
      ...this.pagingFilter,
    };
  }

  cerca() {
    this.store.dispatch(AttoActions.getCercaAtto(this.getRequest()));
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
