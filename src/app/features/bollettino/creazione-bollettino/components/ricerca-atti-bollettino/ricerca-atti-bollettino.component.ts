import { TableComponent } from '@components/layout/table/table.component';
import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { RicercaAttiForm } from '@features/bollettino/creazione-bollettino/models/ricerca-atti-form.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';
import { BaseRicercaBollettinoComponent } from '@features/bollettino/shared/base-ricerca-bollettino.component';
import { selectAtto_integrale, selectEnti_inserzionista, selectMateria, selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectAttiAssociabili, selectTipologiaAtti } from '@store/selectors/bollettino.selector';

import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { CreazioneBollettinoViewService } from '../../services/creazione-bollettino-view.service';
import { RicercaAttiBollettinoConfig } from './types/ricerca-atti-bollettino-config.type';

@Component({
  selector: 'app-ricerca-atti-bollettino',
  imports: [ReactiveFormsModule, CommonModule, TableComponent, EnteInserzionistaAutocompleteComponent, StrutturaAutocompleteComponent],
  templateUrl: './ricerca-atti-bollettino.component.html',
  styleUrl: './ricerca-atti-bollettino.component.scss',
  providers: [CreazioneBollettinoViewService],
})
export class RicercaAttiBollettinoComponent extends BaseRicercaBollettinoComponent implements OnInit {
  readonly config: DynamicDialogConfig<RicercaAttiBollettinoConfig> = inject(DynamicDialogConfig);

  get data(): RicercaAttiBollettinoConfig | undefined {
    return this.config.data;
  }

  readonly #viewService = inject(CreazioneBollettinoViewService);

  attoTypes$: Observable<ListItem[] | undefined>;
  strutture$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;
  materia$: Observable<ListItem[]>;
  attoIntegrale$: Observable<ListItem[]>;

  results$: Observable<GridData<AttoAssociabile> | undefined>;
  selectedIds = new Set<number>();

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });
  dataInsertAttoTpl = viewChild('dataInsertAttoTpl', { read: TemplateRef });
  showAdvanced = false;

  type = computed(() => this.bollettinoRequest().attoAssociableSearchType);
  bollettinoRequest = computed(
    () =>
      this.config.data?.request || {
        attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
      },
  );

  form!: FormGroup<RicercaAttiForm>;

  constructor() {
    super();
    this.attoTypes$ = this.store.select(selectTipologiaAtti);
    this.strutture$ = this.store.select(selectStrutture);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
    this.materia$ = this.store.select(selectMateria);
    this.attoIntegrale$ = this.store.select(selectAtto_integrale);
    this.results$ = this.store.select(selectAttiAssociabili);
    // .pipe(
    //   tap((data) => {
    //     data?.values.forEach((item) => {
    //       const existingItem = this.config.data?.selectedItems.find((selected) => selected.codInternoAtto === item.codInternoAtto);
    //       if (existingItem) {
    //         this.tableRef()?.selectedItems.push(existingItem);
    //       }
    //     });
    //   }),
    // );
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

  onItemSelectChange(itemId: number, event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) {
      this.selectedIds.add(itemId);
    } else {
      this.selectedIds.delete(itemId);
    }
  }

  override setRequest() {
    const { idAtto, attoType, oggetto, numAtto, dataInvioAtto, materiaId, strutturaCode, dataAtto, isAttoIntegrale, enteInserzionistaCode, dataInsertAtto } =
      this.form.getRawValue();

    if (this.config.data)
      this.request = {
        attoAssociableSearchType: this.config.data?.request.attoAssociableSearchType,
        attoType: attoType ? Number(attoType) : undefined,
        numAtto: numAtto ? Number(numAtto) : undefined,
        dataInvioAtto: dataInvioAtto ? new Date(dataInvioAtto) : undefined,
        idAtto: idAtto ? Number(idAtto) : undefined,
        enteInserzionistaCode: enteInserzionistaCode ? Number(enteInserzionistaCode) : undefined,
        oggetto: oggetto || undefined,
        materiaId: materiaId ? Number(materiaId) : undefined,
        lstIdsAttiToExclude: this.config.data?.request.lstIdsAttiToExclude || undefined,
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
    if (this.config.data) {
      const selectedItems = [...(this.tableRef()?.getSelectedItems() || []), ...this.config.data.selectedItems].reduce((acc, item) => {
        acc.set(item.codInternoAtto, item);
        return acc;
      }, new Map<string, AttoAssociabile>());

      this.config.data.onConfirm(Array.from(selectedItems.values()));
    }
  }

  reset() {
    this.form = this.#viewService.getForm(this.bollettinoRequest());
    this.search();
  }
}
