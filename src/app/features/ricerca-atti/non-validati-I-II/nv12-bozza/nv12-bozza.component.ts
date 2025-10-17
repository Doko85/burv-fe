import { createPaginator } from '@components/layout/paginator/models/paginator.view';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';

import { Nv12BozzaViewService } from './services/nv12-bozza.view.service';

@Component({
  selector: 'app-nv12-bozza',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule, HasFunctionalityDirective],
  templateUrl: './nv12-bozza.component.html',
  styleUrl: './nv12-bozza.component.scss',
  providers: [Nv12BozzaViewService, DialogService],
})
export default class Nv12BozzaComponent extends BaseRicercaComponent implements AfterViewInit {
  readonly #viewService = inject(Nv12BozzaViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  bollettinoDelPersonaleTpl = viewChild('bollettinoDelPersonaleTpl', { read: TemplateRef });
  form!: FormGroup;

  disable_deleted = false;

  constructor() {
    super();
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_BOZZA;
    this.form = this.#viewService.getEmptyForm();
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.bollettinoDelPersonaleTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.onPageChanged(createPaginator());
  }

  override setRequest(): CercaAttoRequest {
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto: this.form.get('numAtto')?.value,
      dataAttoDa: this.form.get('dataAttoDa')?.value,
      dataAttoA: this.form.get('dataAttoA')?.value,
      idAtto: this.form.get('idAtto')?.value,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
