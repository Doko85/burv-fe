import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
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

import { Nv34ValidareP3ViewService } from './services/nv34-validare-p3.view.service';
import { NV34ValidareP3Form } from './types/nv34-validare-p3-form.type';

@Component({
  selector: 'app-nv34-validare-p3',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, EnteInserzionistaAutocompleteComponent],
  templateUrl: './nv34-validare-p3.component.html',
  styleUrl: './nv34-validare-p3.component.scss',
  providers: [Nv34ValidareP3ViewService, UserSessionService],
})
export default class Nv34ValidareP3Component implements AfterViewInit, OnInit {
  readonly #viewService = inject(Nv34ValidareP3ViewService);
  readonly #router = inject(Router);
  readonly store = inject(Store);
  readonly userSessionService = inject(UserSessionService);

  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup<NV34ValidareP3Form>;
  attoSearchType: AttoSearchType = AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE;

  attoTypes$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTipologieEnti());
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataInvioAttoTpl()!);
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
    const { filter_idEnteInserzionista: idEnteInserzionista, filter_idAtto: idAtto, filter_tipologia: attoType } = this.form.getRawValue();
    return {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idEnteInserzionista: idEnteInserzionista ?? undefined,
      idAtto: idAtto ?? undefined,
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
