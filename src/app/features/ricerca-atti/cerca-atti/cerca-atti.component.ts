import { ModalComponent } from '@components/layout/modal/modal.component';
import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectStati_atto, selectStrutture, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { CercaAttiViewService } from '@features/ricerca-atti/cerca-atti/services/cerca-atti.view.service';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
// import { SliceListPipe } from '@providers/pipes/slice-list.pipe';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { SelectItem, SelectItemGroup } from 'primeng/api';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { map, Observable, tap } from 'rxjs';

import { ConsultaStoricoComponent } from '../components/consulta-storico/consulta-storico.component';
import { RifiutaAttoComponent } from '../components/rifiuta-atto/rifiuta-atto.component';
import { ValidaAssociaComponent } from '../components/valida-associa/valida-associa.component';
import { AttoSearchType } from '../models/atto-search-type.enum';
import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { RifiutaAtto } from '../models/rifiuta-atto-request';

@Component({
  selector: 'app-cerca-atti',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CustomDatePipe,
    ModalComponent,
    RifiutaAttoComponent,
    ConsultaStoricoComponent,
    CommonModule,
    ValidaAssociaComponent,
    // SliceListPipe,
    AutoCompleteModule,
  ],
  templateUrl: './cerca-atti.component.html',
  styleUrl: './cerca-atti.component.scss',
  providers: [CercaAttiViewService],
})
export default class CercaAttiComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(CercaAttiViewService);
  readonly store = inject(Store);
  // readonly #destroyRef = inject(DestroyRef);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  attoSearchType: AttoSearchType = AttoSearchType.CERCA_ATTO;

  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  form!: FormGroup;
  attoModal?: AttoResponse;
  validaOpen = false;
  eliminaOpen = false;
  rifiutaOpen = false;
  consultaStoricoOpen = false;

  attoStates$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;
  strutture$: Observable<ListItem[]>;
  // entiInserzionista$: Observable<Record<string, ListItem[]>>;
  entiInserzionista$: Observable<SelectItemGroup[]>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.attoStates$ = this.store.select(selectStati_atto);
    this.attoTypes$ = this.store.select(selectTypes);
    this.strutture$ = this.store.select(selectStrutture);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista).pipe(
      map((dictionary) =>
        Object.entries(dictionary).reduce((acc, [key, value]) => {
          let items = [...value].map((item) => ({ value: item.code, label: item.description }) as SelectItem<ListItem>);
          // .sort((a, b) => a.label!.localeCompare(b.label!));

          if (items.length > 200) {
            items = items.slice(0, 200);
          }

          if (!items.length) {
            return acc;
          }

          acc.push({ label: key, items });
          return acc;
        }, new Array<SelectItemGroup<ListItem>>()),
      ),
      tap((items) => console.log(items)),
    );
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));

    // this.form.get('filter_enteInserzionista')?.valueChanges
    // .pipe(
    //   filter(value => !value || value.length >= 3),
    //   debounceTime(500),
    //   distinctUntilChanged(),
    //   takeUntilDestroyed(this.#destroyRef)
    // )
    // .subscribe((query: string) => this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query })));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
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
      numAtto: this.form.get('filter_numAtto')?.value,
      dataAtto: this.form.get('filter_dataAtto')?.value,
      idAtto: this.form.get('filter_idAtto')?.value,
      idStruttura: this.form.get('filter_struttura')?.value,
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
    this.store.dispatch(AttoActions.getCercaAtto(this.getRequest()));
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

  searchEntiInserzionista(event: AutoCompleteCompleteEvent): void {
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: event.query }));
  }
}
