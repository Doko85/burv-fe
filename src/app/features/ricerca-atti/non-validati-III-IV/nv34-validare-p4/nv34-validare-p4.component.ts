import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { EnteAutocompleteComponent } from '@features/ricerca-atti/shared/ente-autocomplete/ente-autocomplete.component';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';

import { Nv34ValidareP4ViewService } from './services/nv34-validare-p4.view.service';
import { NV34ValidareP4Form } from './types/nv34-validare-p4-form.type';

@Component({
  selector: 'app-nv34-validare-p4',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, EnteAutocompleteComponent],
  templateUrl: './nv34-validare-p4.component.html',
  styleUrl: './nv34-validare-p4.component.scss',
  providers: [Nv34ValidareP4ViewService, DialogService],
})
export default class Nv34ValidareP4Component extends BaseRicercaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv34ValidareP4ViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<NV34ValidareP4Form>;

  constructor() {
    super();
    this.form = this.#viewService.getEmptyForm();
    this.attoSearchType = AttoSearchType.NONVALIDATI_III_IV_ATTI_PARTE_IV_DA_VALIDARE;
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idEnteInserzionista, idAtto, numAtto, dataAttoDa, dataAttoA } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto: numAtto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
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
