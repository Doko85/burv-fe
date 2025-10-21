import { TableComponent } from '@components/layout/table/table.component';
import { selectStati_atto, selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { Nv12VediTuttiViewService } from './services/nv12-vedi-tutti.view.service';

@Component({
  selector: 'app-nv12-vedi-tutti',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, StrutturaAutocompleteComponent],
  templateUrl: './nv12-vedi-tutti.component.html',
  styleUrl: './nv12-vedi-tutti.component.scss',
  providers: [Nv12VediTuttiViewService],
})
export default class Nv12VediTuttiComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv12VediTuttiViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup;

  attoStates$: Observable<ListItem[]>;
  attoTypes$: Observable<ListItem[]>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_TUTTI;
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
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const {
      idAtto,
      tipologia: attoType,
      oggetto,
      numAtto,
      dataAttoDa,
      dataAttoA,
      dataInvioAttoDa,
      dataInvioAttoA,
      stato: idStato,
      struttura: strutturaCode,
    } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      idAtto,
      attoType,
      idStato,
      oggetto,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      dataInvioAttoDa: dataInvioAttoDa ?? undefined,
      dataInvioAttoA: dataInvioAttoA ?? undefined,
      strutturaCode,
      numAtto,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
