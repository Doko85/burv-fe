import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { Roles } from '@models/roles';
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

import { Nv34BozzaViewService } from './services/nv34-bozza.view.service';
import { NV34BozzaForm } from './types/nv34-bozza-form.type';

@Component({
  selector: 'app-nv34-bozza',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, EnteInserzionistaAutocompleteComponent],
  templateUrl: './nv34-bozza.component.html',
  styleUrl: './nv34-bozza.component.scss',
  providers: [Nv34BozzaViewService, UserSessionService],
})
export default class Nv34BozzaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv34BozzaViewService);
  readonly #router = inject(Router);
  readonly store = inject(Store);
  readonly userSessionService = inject(UserSessionService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup<NV34BozzaForm>;
  attoSearchType: AttoSearchType;

  attoTypes$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  get isAdmin(): boolean {
    return this.userSessionService.selectedRole()?.description === Roles.NEW_AMMINISTRATORE;
  }

  get isInserzionista(): boolean {
    return this.userSessionService.selectedRole()?.description === Roles.NEW_INSERZIONISTA;
  }

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
    this.attoSearchType = this.isAdmin ? AttoSearchType.NONVALIDATI_III_IV_BOZZA : AttoSearchType.INSERZIONISTI_BOZZA;
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    if (this.isAdmin) {
      this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
    }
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
    const { idEnteInserzionista, idAtto, tipologia: attoType, dataAtto, numAtto } = this.form.getRawValue();

    const request = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      ...this.pagingFilter,
    };

    if (this.isInserzionista) {
      return { ...request, numAtto: numAtto ?? undefined, dataAtto: dataAtto ?? undefined };
    } else if (this.isAdmin) {
      return { ...request, idEnteInserzionista: idEnteInserzionista ?? undefined };
    } else {
      return request;
    }
  }

  cerca() {
    this.store.dispatch(AttoActions.getCercaAtto({ request: this.getRequest() }));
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
