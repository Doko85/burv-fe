import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { BollettinoHistoryRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';
import { BollettinoHistoryResponse, BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { ResponseEntity } from '@models/types/response-entity.type';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectHistoryBollettino } from '@store/selectors/bollettino.selector';

import { AsyncPipe, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { filter, map, Observable } from 'rxjs';

import { BollettinoHistoryViewService } from './services/bollettino-history-view.service';
import { BollettinoHistoryForm } from './types/bollettino-history-form.type';

@Component({
  selector: 'app-consulta-storico-bollettino-modal',
  imports: [TableComponent, AsyncPipe, DatePipe, ReactiveFormsModule],
  templateUrl: './consulta-storico-bollettino-modal.component.html',
  styleUrl: './consulta-storico-bollettino-modal.component.scss',
  providers: [BollettinoHistoryViewService],
})
export class ConsultaStoricoBollettinoModalComponent implements OnInit, AfterViewInit {
  bollettino = input.required<BollettinoResponse>();

  readonly #viewService = inject(BollettinoHistoryViewService);
  readonly #store = inject(Store);
  readonly dialogRef = inject(DynamicDialogRef);

  form: FormGroup<BollettinoHistoryForm>;
  columns?: TableColumn[];

  dataTpl = viewChild('dataTpl', { read: TemplateRef });
  stateTpl = viewChild('stateTpl', { read: TemplateRef });
  prevStateTpl = viewChild('prevStateTpl', { read: TemplateRef });
  operationTpl = viewChild('operationTpl', { read: TemplateRef });

  operations$: Observable<ResponseEntity[]> | undefined;
  history$: Observable<BollettinoHistoryResponse[] | undefined>;

  constructor() {
    this.form = this.#viewService.getForm();
    this.history$ = this.#store.select(selectHistoryBollettino);
    this.operations$ = this.#store.select(selectHistoryBollettino).pipe(
      filter((history) => !!history),
      map((history) => history?.map((item, index) => ({ id: index, description: item.operazione?.description ?? '' }) as ResponseEntity)),
    );
  }

  ngOnInit(): void {
    console.log('storico bollettino');
    // this.#store.dispatch(AttoActions.viewActHistory({ request: this.getRequest() }));
    // this.#store.dispatch(GestioneAttoActions.getOperazioniAtto());
    this.search();
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataTpl()!, this.stateTpl()!, this.prevStateTpl()!, this.operationTpl()!);
  }

  exportExcel() {
    console.log('export excel storico bollettino');
    // this.#store.dispatch(BollettinoActions.exportActHistoryExcel({ request: this.getRequest() }));
  }

  getRequest(): BollettinoHistoryRequest {
    const { operazione, dataOperazione, utente } = this.form.getRawValue();
    return {
      operazione: operazione ?? undefined,
      dataOperazione: dataOperazione ?? undefined,
      utente: utente ?? undefined,
    };
  }

  search() {
    this.#store.dispatch(BollettinoActions.getBollettinoHistory({ id: this.bollettino().id, request: this.getRequest() }));
  }

  reset() {
    this.form = this.#viewService.getForm();
    this.search();
  }
}
