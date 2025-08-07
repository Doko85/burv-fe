import { Paginator } from '@components/layout/paginator/models/paginator.view';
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
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';
import { AppState } from '@store/states/app.state';

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnInit, Output, TemplateRef, ViewChild, viewChild } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder } from '@angular/forms';

import { Observable } from 'rxjs';

import { CustomDatePipe } from '../../../../../../providers/pipes/custom-date.pipe';

@Component({
  selector: 'app-ricerca-atti-bollettino',
  imports: [ReactiveFormsModule, FormsModule, CommonModule, TableComponent, CustomDatePipe],
  templateUrl: './ricerca-atti-bollettino.component.html',
  styleUrl: './ricerca-atti-bollettino.component.scss',
})
export class RicercaAttiBollettinoComponent implements OnInit {
  searchForm!: FormGroup;
  @Input() parte!: number;
  @Output() associaEvent = new EventEmitter<AttoResponse[]>();
  @ViewChild('tableComponent') tableComponent!: TableComponent;

  readonly store: Store<AppState> = inject(Store);
  pagingFilter?: PagingFilter;
  attoTypes$: Observable<ListItem[]>;
  strutture$: Observable<ListItem[]>;
  cercaAtto$: Observable<GridData<AttoResponse> | undefined>;
  attiSearch: GridData<AttoResponse> = { totalCount: 0, values: [] };
  selectedItems: AttoResponse[] = [];
  selectedIds = new Set<number>();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  constructor(private fb: FormBuilder) {
    this.attoTypes$ = this.store.select(selectTypes);
    this.strutture$ = this.store.select(selectStrutture);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
  }

  ngOnInit() {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.searchForm = this.fb.group({
      codiceInterno: [''],
      tipologiaAtto: [''],
      oggetto: [''],
      numeroAtto: [''],
      materia: [''],
      dataInvioAtto: [''],

      // Solo parte 1
      struttura: [''],
      dataAtto: [''],
      tipologiaPubblicazione: [''],

      // Solo parte 2
      enteInserzionista: [''],
      dataInserimentoAtto: [''],
    });

    if (this.parte == 1) {
      this.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    } else if (this.parte == 2) {
      this.getColumnsPt2(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    }
  }

  onItemSelectChange(itemId: number, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedIds.add(itemId);
    } else {
      this.selectedIds.delete(itemId);
    }
  }

  onAssocia() {
    //const selectedItems = this.attiSearch?.values.filter(item => this.selectedIds.has(item.idAtto));
    const selectedItems = this.tableComponent.getSelectedItems() as AttoResponse[];
    this.associaEvent.emit(selectedItems);
  }

  columns?: TableColumn[];
  getColumnsPt1(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): void {
    this.columns = [
      { propName: 'numAtto', label: 'Numero Atto', template: null },
      { propName: 'dtDataAtto', label: 'Data Atto', template: dataAttoTpl },
      { propName: 'dtInvio', label: 'Data Invio', template: dataInvioAttoTpl },
      { propName: 'dsTipoAtto', label: 'Tipologia Atto', template: null },
      { propName: 'strutturaName', label: 'Struttura', template: null },
      { propName: 'dsOggettoTxt', label: 'Oggetto', template: null },
      { propName: 'idAtto', label: 'Codice Interno', template: null },
    ];
  }

  getColumnsPt2(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): void {
    this.columns = [
      { propName: 'idAtto', label: 'Codice Interno', template: null },
      { propName: 'enteInserzionistaName', label: 'Ente Inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'Tipologia Atto', template: null },
      { propName: 'dsOggettoTxt', label: 'Oggetto', template: null },
      { propName: 'numAtto', label: 'Numero', template: null },
      { propName: 'dtInserimento', label: 'Data Inserimento', template: dataInvioAttoTpl },
      { propName: 'dtInvio', label: 'Data Invio', template: dataAttoTpl },
    ];
  }

  showAdvanced = false;

  risultati = [];
  onSearch() {
    const filtroFinale: RicercaFiltro = {
      codiceInterno: this.searchForm.get('codiceInterno')?.value,
      tipologiaAtto: this.searchForm.get('tipologiaAtto')?.value,
      oggetto: this.searchForm.get('oggetto')?.value,
      numeroAtto: this.searchForm.get('numeroAtto')?.value,
      materia: this.searchForm.get('materia')?.value,
      dataInvioAtto: this.searchForm.get('dataInvioAtto')?.value,
    };

    if (this.parte === 1) {
      filtroFinale.struttura = this.searchForm.get('struttura')?.value;
      filtroFinale.dataAtto = this.searchForm.get('dataAtto')?.value;
      filtroFinale.tipologiaPubblicazione = this.searchForm.get('tipologiaPubblicazione')?.value;
    } else if (this.parte === 2) {
      filtroFinale.enteInserzionista = this.searchForm.get('enteInserzionista')?.value;
      filtroFinale.dataInserimentoAtto = this.searchForm.get('dataInserimentoAtto')?.value;
    }

    const dataAtto = filtroFinale.dataAtto ? new Date(filtroFinale.dataAtto) : undefined;
    const dataInsertAtto = filtroFinale.dataInserimentoAtto ? new Date(filtroFinale.dataInserimentoAtto) : undefined;
    const dataInvioAtto = filtroFinale.dataInvioAtto ? new Date(filtroFinale.dataInvioAtto) : undefined;

    /*
    const cercaAttoRequest:CercaAttoRequest = {
        attoSearchType: AttoSearchType.CERCA_ATTO,
        attoType: Number(filtroFinale.tipologiaAtto),
        numAtto: Number(filtroFinale.numeroAtto),
        dataAtto: dataAtto,
        dataInsertAtto: dataInsertAtto,
        dataInvioAtto: dataInvioAtto,
        idAtto: Number(filtroFinale.codiceInterno),
        strutturaCode: Number(filtroFinale.struttura),
        enteInserzionistaCode: Number(filtroFinale.enteInserzionista),
        // MIEI 
        oggetto: filtroFinale.oggetto
        //idStato: 0
    }*/

    const cercaAttoRequest: CercaAttoRequest = {
      attoSearchType: AttoSearchType.CERCA_ATTO,
    };

    if (filtroFinale.tipologiaAtto) cercaAttoRequest.attoType = Number(filtroFinale.tipologiaAtto);
    if (filtroFinale.numeroAtto) cercaAttoRequest.numAtto = Number(filtroFinale.numeroAtto);
    if (dataAtto) cercaAttoRequest.dataAtto = dataAtto;
    if (dataInsertAtto) cercaAttoRequest.dataInsertAtto = dataInsertAtto;
    if (dataInvioAtto) cercaAttoRequest.dataInvioAtto = dataInvioAtto;
    if (filtroFinale.codiceInterno) cercaAttoRequest.idAtto = Number(filtroFinale.codiceInterno);
    if (filtroFinale.struttura) cercaAttoRequest.strutturaCode = Number(filtroFinale.struttura);
    if (filtroFinale.enteInserzionista) cercaAttoRequest.enteInserzionistaCode = Number(filtroFinale.enteInserzionista);
    if (filtroFinale.oggetto) cercaAttoRequest.oggetto = filtroFinale.oggetto;

    //Paginatore
    if (this.pagingFilter != null) {
      cercaAttoRequest.pageIndex = this.pagingFilter?.pageIndex;
      cercaAttoRequest.pageSize = this.pagingFilter?.pageSize;
    } else {
      cercaAttoRequest.pageIndex = 0;
      cercaAttoRequest.pageSize = 10;
    }

    this.store.dispatch(AttoActions.getCercaAtto({ request: cercaAttoRequest }));
    this.store.select(selectCercaAtto).subscribe((data) => {
      if (data) {
        this.attiSearch = data;
      }
    });
  }

  onPageChanged(paginator: Paginator) {
    if (!this.pagingFilter) {
      this.pagingFilter = {};
    }
    this.pagingFilter.pageIndex = paginator.currentPage;
    this.pagingFilter.pageSize = paginator.pageSize;
    this.onSearch();
  }
}

export type RicercaFiltro = {
  codiceInterno: string;
  tipologiaAtto: string;
  oggetto: string;
  numeroAtto: string;
  materia: string;
  dataInvioAtto: string;
  struttura?: string;
  dataAtto?: string;
  tipologiaPubblicazione?: string;
  enteInserzionista?: string;
  dataInserimentoAtto?: string;
};
