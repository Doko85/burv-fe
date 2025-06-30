import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectStati_atto, selectStrutture, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { AttoSearchType } from '../models/atto-search-type.enum';
import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { BaseRicercaComponent } from '../shared/base-ricerca/base-ricerca.component';
import { InserzionistaVediTuttiViewService } from './services/inserzionista-vedi-tutti-view.service';
import { InserzionistaVediTuttiForm } from './types/inserzionista-vedi-tutti-form.type';

@Component({
  selector: 'app-inserzionista-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, CustomDatePipe, CommonModule, HasFunctionalityDirective],
  templateUrl: './inserzionista-vedi-tutti.component.html',
  styleUrl: './inserzionista-vedi-tutti.component.scss',
  providers: [InserzionistaVediTuttiViewService, DialogService],
})
export default class InserzionistaVediTuttiComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(InserzionistaVediTuttiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  form!: FormGroup<InserzionistaVediTuttiForm>;
  attoStates$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;
  strutture$: Observable<ListItem[]>;

  constructor(dialogService: DialogService) {
    super(dialogService);
    this.attoSearchType = AttoSearchType.INSERZIONISTI_TUTTI;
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

  override setRequest(): CercaAttoRequest {
    const { idAtto, numAtto, dataAtto, struttura: idStruttura, oggetto, stato: idStato, tipologia: attoType } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto: numAtto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      oggetto: oggetto ?? undefined,
      idStato: idStato ?? undefined,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      strutturaCode: idStruttura ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset(): void {
    this.form = this.#viewService.getEmptyForm();
  }
}
