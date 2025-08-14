import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { selectEnti_inserzionista, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { EnteInserzionistaAutocompleteComponent } from '@features/ricerca-atti/shared/ente-inserzionista-autocomplete/ente-inserzionista-autocomplete.component';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { Nv34BozzaViewService } from './services/nv34-bozza.view.service';
import { NV34BozzaForm } from './types/nv34-bozza-form.type';

@Component({
  selector: 'app-nv34-bozza',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, EnteInserzionistaAutocompleteComponent],
  templateUrl: './nv34-bozza.component.html',
  styleUrl: './nv34-bozza.component.scss',
  providers: [Nv34BozzaViewService, DialogService],
})
export default class Nv34BozzaComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv34BozzaViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  form!: FormGroup<NV34BozzaForm>;

  attoTypes$: Observable<ListItem[]>;
  entiInserzionista$: Observable<Record<string, ListItem[]>>;

  get isAdmin(): boolean {
    const userRoleCode = this.userSessionService.selectedRole()?.code.toLocaleLowerCase();
    return userRoleCode === Roles.NEW_AMMINISTRATORE.toLocaleLowerCase() || userRoleCode === Roles.NEW_AMM_FIRMA.toLocaleLowerCase();
  }

  get isInserzionista(): boolean {
    return this.userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase();
  }

  constructor(dialogService: DialogService) {
    super(dialogService);
    this.form = this.#viewService.getEmptyForm(this.isAdmin);
    this.attoTypes$ = this.store.select(selectTypes);
    this.entiInserzionista$ = this.store.select(selectEnti_inserzionista);
    this.attoSearchType = this.isAdmin ? AttoSearchType.NONVALIDATI_III_IV_BOZZA : AttoSearchType.INSERZIONISTI_BOZZA;
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTypes());
    if (this.isAdmin) {
      this.store.dispatch(GestioneAttoActions.getAllEntiInserzionista({ query: '' }));
    }
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idEnteInserzionista, idAtto, tipologia: attoType, dataAtto, numAtto } = this.form.getRawValue();

    const request = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      idAtto: idAtto ?? undefined,
      ...this.pagingFilter,
    };

    if (this.isInserzionista) {
      this.attoRequest = { ...request, numAtto: numAtto ?? undefined, dataAtto: dataAtto ?? undefined };
    } else if (this.isAdmin) {
      this.attoRequest = { ...request, enteInserzionistaCode: idEnteInserzionista ?? undefined };
    } else {
      this.attoRequest = request;
    }

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm(this.isAdmin);
    this.search();
  }
}
