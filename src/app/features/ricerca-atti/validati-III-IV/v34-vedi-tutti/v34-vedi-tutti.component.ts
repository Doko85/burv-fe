import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectStati_atto, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { AttoStates } from '@models/enums/atto-states.enum';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { V34VediTuttiViewService } from './services/v34-vedi-tutti.view.service';
import { V34VediTuttiForm } from './types/v34-vedi-tutti-form.type';

@Component({
  selector: 'app-v34-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, EnteInserzionistaAutocompleteComponent, HasFunctionalityDirective],
  templateUrl: './v34-vedi-tutti.component.html',
  styleUrl: './v34-vedi-tutti.component.scss',
  providers: [V34VediTuttiViewService, DialogService],
})
export default class V34VediTuttiComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(V34VediTuttiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  attoStatesEnum = AttoStates;

  form!: FormGroup<V34VediTuttiForm>;
  attoTypes$: Observable<ListItem[]>;
  attoStates$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  constructor(dialogService: DialogService) {
    super(dialogService);
    this.attoSearchType = AttoSearchType.VALIDATI_III_IV_TUTTI;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
    this.attoStates$ = this.store.select(selectStati_atto);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    this.store.dispatch(GestioneAttoActions.getStatiAtto({ attoSearchType: this.attoSearchType }));
    this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const { idAtto, tipologia: attoType, idEnteInserzionista, idStato: idStato, oggetto, dataAtto, numAtto, dataInvioAtto } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      idAtto: idAtto ?? undefined,
      enteInserzionistaCode: idEnteInserzionista ?? undefined,
      idStato: idStato ?? undefined,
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
