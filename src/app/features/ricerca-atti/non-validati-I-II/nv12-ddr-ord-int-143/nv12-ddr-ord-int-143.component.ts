import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { Nv12DdrOrdInt143ViewService } from './services/nv12-ddr-ord-int-143.view.service';

@Component({
  selector: 'app-nv12-ddr-ord-int-143',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule],
  templateUrl: './nv12-ddr-ord-int-143.component.html',
  styleUrl: './nv12-ddr-ord-int-143.component.scss',
  providers: [Nv12DdrOrdInt143ViewService],
})
export default class Nv12DdrOrdInt143Component implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv12DdrOrdInt143ViewService);
  readonly store = inject(Store);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;

  columns?: TableColumn[];
  pagingFilter?: PagingFilter;

  form!: FormGroup;
  attoSearchType: AttoSearchType = AttoSearchType.NONVALIDATI_I_II_DDR_ODR_143;
  strutture$: Observable<ListItem[]>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.strutture$ = this.store.select(selectStrutture);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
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
      idAtto: this.form.get('filter_idAtto')?.value,
      idStruttura: this.form.get('filter_struttura')?.value,
      attoType: this.form.get('filter_tipologia')?.value,
      oggetto: this.form.get('filter_oggetto')?.value,
      dataAtto: this.form.get('filter_dataAtto')?.value,
      numAtto: this.form.get('filter_numAtto')?.value,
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
  rifiuta(row: AttoResponse): void {
    console.log('rifiuta', row);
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
