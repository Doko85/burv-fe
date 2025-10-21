import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { CercaAttoRequest } from '../models/cerca-atto-request.type';
import { BaseRicercaComponent } from '../shared/base-ricerca/base-ricerca.component';
import { InserzionistaRifiutatiViewService } from './services/inserzionista-rifiutati-view.service';
import { InserzionistaRifiutatiForm } from './types/inserzionista-rifiutati-form.type';

@Component({
  selector: 'app-inserzionista-rifiutati',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective],
  templateUrl: './inserzionista-rifiutati.component.html',
  styleUrl: './inserzionista-rifiutati.component.scss',
  providers: [InserzionistaRifiutatiViewService, DialogService],
})
export default class InserzionistaInviatiComponent extends BaseRicercaComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(InserzionistaRifiutatiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  form!: FormGroup<InserzionistaRifiutatiForm>;
  attoTypes$: Observable<ListItem[]>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.INSERZIONISTI_RIFIUTATI;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idAtto, tipologia: attoType, dataAttoDa, dataAttoA, numAtto } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      numAtto: numAtto ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
