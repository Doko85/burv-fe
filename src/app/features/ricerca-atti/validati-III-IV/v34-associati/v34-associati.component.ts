import { TableComponent } from '@components/layout/table/table.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { EnteAutocompleteComponent } from '@features/ricerca-atti/shared/ente-autocomplete/ente-autocomplete.component';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { V34AssociatiViewService } from './services/v34-associati.view.service';
import { V34AssociatiForm } from './types/v34-associati-form.type';

@Component({
  selector: 'app-v34-associati',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, EnteAutocompleteComponent, HasFunctionalityDirective],
  templateUrl: './v34-associati.component.html',
  styleUrl: './v34-associati.component.scss',
  providers: [V34AssociatiViewService, DialogService],
})
export default class V34AssociatiComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(V34AssociatiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<V34AssociatiForm>;

  attoTypes$: Observable<ListItem[]>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.VALIDATI_III_IV_ATTI_ASSOCIATI;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const {
      idAtto,
      tipologia: attoType,
      idEnteInserzionista,
      oggetto,
      numAtto,
      dataAttoDa,
      dataAttoA,
      dataInvioAttoDa,
      dataInvioAttoA,
    } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      idAtto: idAtto ?? undefined,
      enteInserzionistaCode: idEnteInserzionista ?? undefined,
      attoType: attoType ?? undefined,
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
