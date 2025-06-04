import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStrutture, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Observable } from 'rxjs';

import { V12AssociatiViewService } from './services/v12-associati.view.service';
import { V12AssociatiForm } from './types/v12-associati-form.type';

@Component({
  selector: 'app-v12-associati',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule, HasFunctionalityDirective],
  templateUrl: './v12-associati.component.html',
  styleUrl: './v12-associati.component.scss',
  providers: [V12AssociatiViewService, UserSessionService],
})
export default class V12AssociatiComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(V12AssociatiViewService);
  readonly #router = inject(Router);
  readonly store = inject(Store);
  readonly userSessionService = inject(UserSessionService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup<V12AssociatiForm>;
  attoSearchType: AttoSearchType = AttoSearchType.VALIDATI_I_II_ATTI_ASSOCIATI;

  strutture$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.strutture$ = this.store.select(selectStrutture);
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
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
    const {
      filter_idStruttura: idStruttura,
      filter_idAtto: idAtto,
      filter_tipologia: attoType,
      filter_dataAtto: dataAtto,
      filter_dataInvioAtto: dataInvioAtto,
      filter_oggetto: oggetto,
      filter_numAtto: numAtto,
    } = this.form.getRawValue();
    return {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idStruttura: idStruttura ?? undefined,
      idAtto: idAtto ?? undefined,
      oggetto: oggetto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      dataInvioAtto: dataInvioAtto ?? undefined,
      numAtto: numAtto ?? undefined,
      ...this.pagingFilter,
    };
  }

  cerca() {
    this.store.dispatch(AttoActions.getCercaAtto(this.getRequest()));
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  associaAlPersonale() {
    console.log('associaAlPersonale');
  }

  modifica(row: AttoResponse): void {
    this.#router.navigateByUrl('/modifica-atto/' + row.idAtto);
    console.log('modifica', row);
  }
  valida(row: AttoResponse): void {
    console.log('valida', row);
  }

  rifiuta(row: AttoResponse): void {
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
