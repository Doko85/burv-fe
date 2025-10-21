// import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStati_atto, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { CercaAttiViewService } from '@features/ricerca-atti/cerca-atti/services/cerca-atti.view.service';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
import { AttoActions } from '@store/actions/atto.actions';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { AttoSearchType } from '../models/atto-search-type.enum';
import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { BaseRicercaComponent } from '../shared/base-ricerca/base-ricerca.component';
import { EnteAutocompleteComponent } from '../shared/ente-autocomplete/ente-autocomplete.component';
import { StrutturaAutocompleteComponent } from '../shared/struttura-autocomplete/struttura-autocomplete.component';
import { CercaAttiForm } from './types/cerca-atti-form.type';

@Component({
  selector: 'app-cerca-atti',
  imports: [
    TableComponent,
    ReactiveFormsModule,
    CustomDatePipe,
    CommonModule,
    EnteAutocompleteComponent,
    HasFunctionalityDirective,
    StrutturaAutocompleteComponent,
  ],
  templateUrl: './cerca-atti.component.html',
  styleUrl: './cerca-atti.component.scss',
  providers: [CercaAttiViewService, DialogService],
})
export default class CercaAttiComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(CercaAttiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<CercaAttiForm>;
  attoStates$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;

  get formIsEmpty(): boolean {
    return Object.entries(this.form.value).every(([, value]) => !value);
  }

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.CERCA_ATTO;
    this.form = this.#viewService.getEmptyForm();
    this.attoStates$ = this.store.select(selectStati_atto);
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
  }

  override setRequest(): CercaAttoRequest {
    const { idAtto, attoType, idStato, oggetto, dataAttoDa, dataAttoA, dataInvioAttoDa, dataInvioAttoA, strutturaCode, enteInserzionistaCode, numAtto } =
      this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto: numAtto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      dataInvioAttoDa: dataInvioAttoDa ?? undefined,
      dataInvioAttoA: dataInvioAttoA ?? undefined,
      idAtto: idAtto ?? undefined,
      enteInserzionistaCode: enteInserzionistaCode ?? undefined,
      oggetto: oggetto ?? undefined,
      idStato: idStato ?? undefined,
      attoType: attoType ?? undefined,
      strutturaCode: strutturaCode ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.store.dispatch(AttoActions.resetCercaAtto());
  }
}
