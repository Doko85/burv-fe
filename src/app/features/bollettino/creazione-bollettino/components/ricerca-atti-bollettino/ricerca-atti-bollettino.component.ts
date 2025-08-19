import { TableComponent } from '@components/layout/table/table.component';
import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { RicercaAttiForm } from '@features/bollettino/creazione-bollettino/models/ricerca-atti-form.type';
import { CreazioneBollettinoViewService } from '@features/bollettino/creazione-bollettino/services/creazione-bolletino-view.service';
import { BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';
import { BaseRicercaBollettinoComponent } from '@features/bollettino/shared/base-ricerca-bollettino.component';
import { selectAtto_integrale, selectEnti_inserzionista, selectMateria, selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectAttiAssociabili, selectTipologiaAtti } from '@store/selectors/bollettino.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, computed, inject, input, OnInit, output, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { CustomDatePipe } from '../../../../../providers/pipes/custom-date.pipe';

@Component({
  selector: 'app-ricerca-atti-bollettino',
  imports: [ReactiveFormsModule, CommonModule, TableComponent, CustomDatePipe, EnteInserzionistaAutocompleteComponent],
  templateUrl: './ricerca-atti-bollettino.component.html',
  styleUrl: './ricerca-atti-bollettino.component.scss',
})
export class RicercaAttiBollettinoComponent extends BaseRicercaBollettinoComponent implements OnInit, AfterViewInit {
  bollettinoRequest = input.required<BaseAttiAssociabiliRequest>();
  associaEvent = output<AttoResponse[]>();

  attoTypes$: Observable<ListItem[] | undefined>;
  strutture$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;
  materia$: Observable<ListItem[]>;
  attoIntegrale$: Observable<ListItem[]>;

  form!: FormGroup<RicercaAttiForm>;
  results$: Observable<GridData<AttoAssociabile> | undefined>;
  selectedIds = new Set<number>();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });
  dataInsertAttoTpl = viewChild('dataInsertAttoTpl', { read: TemplateRef });
  showAdvanced = false;

  type = computed(() => this.bollettinoRequest().attoAssociableSearchType || AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI);

  readonly #viewService = inject(CreazioneBollettinoViewService);

  constructor(dialogService: DialogService) {
    super(dialogService);
    this.attoTypes$ = this.store.select(selectTipologiaAtti);
    this.strutture$ = this.store.select(selectStrutture);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
    this.materia$ = this.store.select(selectMateria);
    this.attoIntegrale$ = this.store.select(selectAtto_integrale);
    this.results$ = this.store.select(selectAttiAssociabili);
  }

  ngOnInit() {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
    this.store.dispatch(BollettinoActions.getTipoAttoAssociabili({ request: this.bollettinoRequest() }));
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
    this.store.dispatch(GestioneAttoActions.getMateria());
    this.store.dispatch(GestioneAttoActions.getAttoIntegrale());
    this.form = this.#viewService.getForm(this.bollettinoRequest());
    this.search();
  }

  ngAfterViewInit(): void {
    if (this.type() === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI) {
      this.getColumnsPt1();
    } else if (this.type() === AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI) {
      this.getColumnsPt2();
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
    const selectedItems = this.tableRef()!.getSelectedItems() as AttoResponse[];
    this.associaEvent.emit(selectedItems);
  }

  getColumnsPt1(): void {
    this.columns = this.#viewService.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
  }

  getColumnsPt2(): void {
    this.columns = this.#viewService.getColumnsPt2(this.dataInvioAttoTpl()!, this.dataInsertAttoTpl()!);
  }

  override setRequest() {
    const { idAtto, attoType, oggetto, numAtto, dataInvioAtto, materiaId, strutturaCode, dataAtto, isAttoIntegrale, enteInserzionistaCode, dataInsertAtto } =
      this.form.getRawValue();
    this.request = {
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
      attoType: attoType ? Number(attoType) : undefined,
      numAtto: numAtto ? Number(numAtto) : undefined,
      dataInvioAtto: dataInvioAtto ? new Date(dataInvioAtto) : undefined,
      idAtto: idAtto ? Number(idAtto) : undefined,
      enteInserzionistaCode: enteInserzionistaCode ? Number(enteInserzionistaCode) : undefined,
      oggetto: oggetto || undefined,
      materiaId: materiaId ? Number(materiaId) : undefined,
    };

    if (this.request) {
      if (this.type() === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI) {
        this.request.strutturaCode = strutturaCode ? Number(strutturaCode) : undefined;
        this.request.dataAtto = dataAtto ? new Date(dataAtto) : undefined;
        this.request.isAttoIntegrale = isAttoIntegrale === 'S' || undefined;
      } else if (this.type() === AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI) {
        this.request.enteInserzionistaCode = enteInserzionistaCode ? Number(enteInserzionistaCode) : undefined;
        this.request.dataInsertAtto = dataInsertAtto ? new Date(dataInsertAtto) : undefined;
      }
    }

    return this.getRequest();
  }

  associa() {
    console.log('Associa clicked');
  }

  reset() {
    this.form = this.#viewService.getForm(this.bollettinoRequest());
    this.search();
  }
}
