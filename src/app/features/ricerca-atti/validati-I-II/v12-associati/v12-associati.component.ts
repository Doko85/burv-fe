import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { V12AssociatiViewService } from './services/v12-associati.view.service';
import { V12AssociatiForm } from './types/v12-associati-form.type';

@Component({
  selector: 'app-v12-associati',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule, HasFunctionalityDirective, StrutturaAutocompleteComponent],
  templateUrl: './v12-associati.component.html',
  styleUrl: './v12-associati.component.scss',
  providers: [V12AssociatiViewService, DialogService],
})
export default class V12AssociatiComponent extends BaseRicercaComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(V12AssociatiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<V12AssociatiForm>;

  attoTypes$: Observable<ListItem[]>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.VALIDATI_I_II_ATTI_ASSOCIATI;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idStruttura, idAtto, tipologia: attoType, dataAttoDa, dataAttoA, dataInvioAttoDa, dataInvioAttoA, oggetto, numAtto } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      strutturaCode: idStruttura ?? undefined,
      idAtto: idAtto ?? undefined,
      oggetto: oggetto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      dataInvioAttoDa: dataInvioAttoDa ?? undefined,
      dataInvioAttoA: dataInvioAttoA ?? undefined,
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
