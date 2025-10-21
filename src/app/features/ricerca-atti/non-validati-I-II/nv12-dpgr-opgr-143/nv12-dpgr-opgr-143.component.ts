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

import { Nv12DpgrOpgr143ViewService } from './services/nv12-dpgr-opgr-143.view.service';

@Component({
  selector: 'app-nv12-dpgr-opgr-143',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective, StrutturaAutocompleteComponent],
  templateUrl: './nv12-dpgr-opgr-143.component.html',
  styleUrl: './nv12-dpgr-opgr-143.component.scss',
  providers: [Nv12DpgrOpgr143ViewService, DialogService],
})
export default class Nv12DpgrOpgr143Component extends BaseRicercaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12DpgrOpgr143ViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  form!: FormGroup;

  constructor() {
    super();
    this.form = this.#viewService.getEmptyForm();
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_DPGR_OPGR_143_DA_VALIDARE;
  }
  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const { struttura: strutturaCode, tipologia: attoType, oggetto, numAtto, dataAttoDa, dataAttoA } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      strutturaCode,
      attoType,
      oggetto,
      numAtto,
      dataAttoDa: dataAttoDa ?? undefined,
      dataAttoA: dataAttoA ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
