import { TableComponent } from '@components/layout/table/table.component';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { StrutturaAutocompleteComponent } from '@features/ricerca-atti/shared/struttura-autocomplete/struttura-autocomplete.component';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';

import { Nv12DdrOdrOggValidareViewService } from './services/nv12-ddr-odr-ogg-validare.view.service';

@Component({
  selector: 'app-nv12-ddr-odr-ogg-validare',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, StrutturaAutocompleteComponent],
  templateUrl: './nv12-ddr-odr-ogg-validare.component.html',
  styleUrl: './nv12-ddr-odr-ogg-validare.component.scss',
  providers: [Nv12DdrOdrOggValidareViewService, DialogService],
})
export default class Nv12DdrOdrOggValidareComponent extends BaseRicercaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12DdrOdrOggValidareViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  bollettinoDelPersonaleTpl = viewChild('bollettinoDelPersonaleTpl', { read: TemplateRef });

  form!: FormGroup;

  constructor() {
    super();

    this.form = this.#viewService.getEmptyForm();
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE;
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.bollettinoDelPersonaleTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const { numAtto, dataAttoDa, dataAttoA, idStruttura: strutturaCode } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      strutturaCode,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
