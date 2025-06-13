import { ModalComponent } from '@components/layout/modal/modal.component';
import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStati_atto, selectStrutture, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { AttoSearchType } from '../models/atto-search-type.enum';
import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { InserzionistaVediTuttiViewService } from './services/inserzionista-vedi-tutti-view.service';
import { InserzionistaVediTuttiForm } from './types/inserzionista-vedi-tutti-form.type';

@Component({
  selector: 'app-inserzionista-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, CustomDatePipe, ModalComponent, CommonModule],
  templateUrl: './inserzionista-vedi-tutti.component.html',
  styleUrl: './inserzionista-vedi-tutti.component.scss',
  providers: [InserzionistaVediTuttiViewService],
})
export default class InserzionistaVediTuttiComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(InserzionistaVediTuttiViewService);
  readonly store = inject(Store);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  attoSearchType: AttoSearchType = AttoSearchType.INSERZIONISTI_TUTTI;

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup<InserzionistaVediTuttiForm>;
  attoModal?: AttoResponse;
  validaOpen = false;
  eliminaOpen = false;

  attoStates$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;
  strutture$: Observable<ListItem[]>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoStates$ = this.store.select(selectStati_atto);
    this.attoTypes$ = this.store.select(selectTypes);
    this.strutture$ = this.store.select(selectStrutture);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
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
    const { idAtto, numAtto, dataAtto, struttura: idStruttura, oggetto, stato: idStato, tipologia: attoType } = this.form.getRawValue();
    return {
      attoSearchType: this.attoSearchType,
      numAtto: numAtto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      oggetto: oggetto ?? undefined,
      idStato: idStato ?? undefined,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      idStruttura: idStruttura ?? undefined,
      ...this.pagingFilter,
    };
  }

  openValida(row: AttoResponse): void {
    this.attoModal = row;
    this.validaOpen = true;
  }

  confermaValidazione(idBollettino: number | undefined) {
    if (idBollettino) {
      console.log('Valida e Associa atto al bollettino', idBollettino);
    } else {
      console.log('Valida atto');
    }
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

  closeModal() {
    this.validaOpen = false;
    this.eliminaOpen = false;
    this.attoModal = undefined;
  }

  cerca() {
    this.store.dispatch(AttoActions.getCercaAtto({ request: this.getRequest() }));
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  modifica(row: AttoResponse): void {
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
