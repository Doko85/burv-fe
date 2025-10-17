import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStati_atto, selectStrutture, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { AttoStates } from '@models/enums/atto-states.enum';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { V12VediTuttiViewService } from './services/v12-vedi-tutti.view.service';
import { V12VediTuttiForm } from './types/v12-vedi-tutti-form.type';

@Component({
  selector: 'app-v12-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule, HasFunctionalityDirective, StrutturaAutocompleteComponent],
  templateUrl: './v12-vedi-tutti.component.html',
  styleUrl: './v12-vedi-tutti.component.scss',
  providers: [V12VediTuttiViewService, DialogService],
})
export default class V12VediTuttiComponent extends BaseRicercaComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(V12VediTuttiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  attoStatesEnum = AttoStates;

  form!: FormGroup<V12VediTuttiForm>;
  strutture$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;
  attoStates$: Observable<ListItem[]>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.VALIDATI_I_II_TUTTI;
    this.form = this.#viewService.getEmptyForm();
    this.strutture$ = this.store.select(selectStrutture);
    this.attoTypes$ = this.store.select(selectTypes);
    this.attoStates$ = this.store.select(selectStati_atto);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const {
      idAtto,
      tipologia: attoType,
      dataAttoDa,
      dataAttoA,
      dataInvioAttoDa,
      dataInvioAttoA,
      oggetto,
      numAtto,
      strutturaCode,
      stato: idStato,
    } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      strutturaCode: strutturaCode ?? undefined,
      idAtto: idAtto ?? undefined,
      oggetto: oggetto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      dataInvioAttoDa: dataInvioAttoDa ?? undefined,
      dataInvioAttoA: dataInvioAttoA ?? undefined,
      numAtto: numAtto ?? undefined,
      idStato: idStato ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
