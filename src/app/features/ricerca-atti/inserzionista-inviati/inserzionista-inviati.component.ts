import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Observable } from 'rxjs';

import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { InserzionistaInviatiViewService } from './services/inserzionista-inviati-view.service';
import { InserzionistaInviatiForm } from './types/inserzionista-inviati-form.type';

@Component({
  selector: 'app-inserzionista-inviati',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective],
  templateUrl: './inserzionista-inviati.component.html',
  styleUrl: './inserzionista-inviati.component.scss',
  providers: [InserzionistaInviatiViewService, UserSessionService],
})
export default class InserzionistaInviatiComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(InserzionistaInviatiViewService);
  readonly #router = inject(Router);
  readonly store = inject(Store);
  readonly userSessionService = inject(UserSessionService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup<InserzionistaInviatiForm>;
  attoSearchType: AttoSearchType = AttoSearchType.INSERZIONISTI_INVIATI;

  attoTypes$: Observable<ListItem[]>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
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
    const { idAtto, tipologia: attoType, dataAtto, numAtto } = this.form.getRawValue();
    return {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      numAtto: numAtto ?? undefined,
      ...this.pagingFilter,
    };
  }

  cerca() {
    this.store.dispatch(AttoActions.getCercaAtto({ request: this.getRequest() }));
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  modifica(row: AttoResponse): void {
    this.#router.navigateByUrl('/modifica-atto/' + row.idAtto);
    console.log('modifica', row);
  }

  invia(row: AttoResponse): void {
    console.log('invia', row);
  }

  anteprimaPdf(row: AttoResponse): void {
    console.log('anteprimaPdf', row);
  }

  anteprimaHtml(row: AttoResponse): void {
    console.log('anteprimaHtml', row);
  }
}
