import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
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
  imports: [TableComponent, ReactiveFormsModule, CommonModule, EnteInserzionistaAutocompleteComponent, HasFunctionalityDirective],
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
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  constructor(dialogService: DialogService) {
    super(dialogService);
    this.attoSearchType = AttoSearchType.VALIDATI_III_IV_ATTI_ASSOCIATI;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const { idAtto, tipologia: attoType, idEnteInserzionista, oggetto, dataAtto, numAtto, dataInvioAtto } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      idAtto: idAtto ?? undefined,
      enteInserzionistaCode: idEnteInserzionista ?? undefined,
      attoType: attoType ?? undefined,
      oggetto: oggetto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      dataInvioAtto: dataInvioAtto ?? undefined,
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
