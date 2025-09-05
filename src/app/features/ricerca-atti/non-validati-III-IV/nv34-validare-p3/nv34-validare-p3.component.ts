import { createPaginator } from '@components/layout/paginator/models/paginator.view';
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

import { Nv34ValidareP3ViewService } from './services/nv34-validare-p3.view.service';
import { NV34ValidareP3Form } from './types/nv34-validare-p3-form.type';

@Component({
  selector: 'app-nv34-validare-p3',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, EnteAutocompleteComponent],
  templateUrl: './nv34-validare-p3.component.html',
  styleUrl: './nv34-validare-p3.component.scss',
  providers: [Nv34ValidareP3ViewService, DialogService],
})
export default class Nv34ValidareP3Component extends BaseRicercaComponent implements AfterViewInit, OnInit {
  readonly #viewService = inject(Nv34ValidareP3ViewService);

  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<NV34ValidareP3Form>;

  attoTypes$: Observable<ListItem[]>;

  constructor() {
    super(inject(DialogService));
    this.attoSearchType = AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_III_DA_VALIDARE;
    this.form = this.#viewService.getEmptyForm();
    this.attoTypes$ = this.store.select(selectTypes);
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getTipologieEnti());
    this.store.dispatch(GestioneAttoActions.getTypes());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idEnteInserzionista, idAtto, tipologia: attoType } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      attoType: attoType ?? undefined,
      enteInserzionistaCode: idEnteInserzionista ?? undefined,
      idAtto: idAtto ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
