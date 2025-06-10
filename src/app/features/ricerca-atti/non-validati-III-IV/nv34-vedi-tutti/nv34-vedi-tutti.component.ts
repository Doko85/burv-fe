import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectStati_atto, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { NV34VediTuttiViewService } from './services/nv34-vedi-tutti.view.service';
import { NV34VediTuttiForm } from './types/nv34-vedi-tutti-form.type';

@Component({
  selector: 'app-nv34-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, EnteInserzionistaAutocompleteComponent],
  templateUrl: './nv34-vedi-tutti.component.html',
  styleUrl: './nv34-vedi-tutti.component.scss',
  providers: [NV34VediTuttiViewService],
})
export default class Nv34VediTuttiComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(NV34VediTuttiViewService);
  readonly store = inject(Store);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  columns?: TableColumn[];
  form!: FormGroup<NV34VediTuttiForm>;
  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  pagingFilter?: PagingFilter;
  attoSearchType: AttoSearchType = AttoSearchType.NONVALIDATI_III_IV_TUTTI;

  attoTypes$: Observable<ListItem[]>;
  attoStates$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
    this.attoStates$ = this.store.select(selectStati_atto);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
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
    const {
      filter_idAtto: idAtto,
      filter_tipologia: attoType,
      filter_stato: idStato,
      filter_dataAtto: dataAtto,
      filter_dataInvioAtto: dataInvioAtto,
      filter_oggetto: oggetto,
      filter_idEnteInserzionista: idEnteInserzionista,
      filter_numAtto: numAtto,
    } = this.form.getRawValue();

    return {
      attoSearchType: this.attoSearchType,
      idAtto: idAtto ?? undefined,
      idEnteInserzionista: idEnteInserzionista ?? undefined,
      attoType: attoType ?? undefined,
      idStato: idStato ?? undefined,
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

  modifica(row: AttoResponse): void {
    console.log('modifica', row);
  }
  valida(row: AttoResponse): void {
    console.log('valida', row);
  }
  rifiuta(row: AttoResponse): void {
    console.log('rifiuta', row);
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
