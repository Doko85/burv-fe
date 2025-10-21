import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';

import { Nv34AvvPresValidareViewService } from './services/nv34-avv-pres-validare.view.service';
import { NV34AvvPresValidareForm } from './types/nv34-avv-pres-validare-form.type';

@Component({
  selector: 'app-nv34-avv-pres-validare',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective],
  templateUrl: './nv34-avv-pres-validare.component.html',
  styleUrl: './nv34-avv-pres-validare.component.scss',
  providers: [Nv34AvvPresValidareViewService, DialogService],
})
export default class Nv34AvvPresValidareComponent extends BaseRicercaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv34AvvPresValidareViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  form!: FormGroup<NV34AvvPresValidareForm>;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.NONVALIDATI_III_IV_AVVISI_PRESIDENTE_DA_VALIDARE;
    this.form = this.#viewService.getEmptyForm();
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    const { idAtto, numAtto, dataAttoDa, dataAttoA } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto: numAtto ?? undefined,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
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
