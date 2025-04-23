import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectStoricoAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, input, output, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { ConsultaStoricoRequest } from './models/consulta-storico-request.type';
import { ConsultaStoricoViewService } from './services/consulta-storico.view.service';

@Component({
  selector: 'app-consulta-storico',
  imports: [ReactiveFormsModule, TableComponent, DatePipe, CommonModule],
  templateUrl: './consulta-storico.component.html',
  styleUrl: './consulta-storico.component.scss',
  providers: [ConsultaStoricoViewService],
})
export class ConsultaStoricoComponent implements AfterViewInit {
  atto = input.required<AttoResponse>();
  closeSection = output();

  readonly #viewService = inject(ConsultaStoricoViewService);
  readonly store = inject(Store);

  storicoAtto$!: Observable<GridData<StoricoAtto> | undefined>;
  form: FormGroup;
  columns?: TableColumn[];

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  pagingFilter?: PagingFilter;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
  }
  ngAfterViewInit(): void {
    this.storicoAtto$ = this.store.select(selectStoricoAtto);
    this.store.dispatch(AttoActions.getStoricoAtto(this.getRequest()));
  }

  esportExcel() {
    console.log('Esporta Excel');
  }

  getRequest(): ConsultaStoricoRequest {
    return {
      codiceInterno: this.atto().codiceInterno,
      numeroAtto: this.form.get('consultaStorico_numeroAtto')?.value,
      operazione: this.form.get('consultaStorico_operazione')?.value,
      dataOperazine: this.form.get('consultaStorico_dataOperazione')?.value,
      ...this.pagingFilter,
    };
  }

  onPageChanged(paginator: Paginator) {
    if (!this.pagingFilter) {
      this.pagingFilter = {};
    }
    this.pagingFilter.pageIndex = paginator.currentPage;
    this.pagingFilter.pageSize = paginator.pageSize;
  }

  cerca() {
    this.store.dispatch(AttoActions.getStoricoAtto(this.getRequest()));
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }
}
