import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectOperazioni_atto } from '@features/gestione-atto/store';
import { BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { ListItem } from '@models/types/list-item.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { Store } from '@ngrx/store';
import { selectActHistory } from '@store/selectors/atto.selector';

import { AsyncPipe, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { BollettinoHistoryViewService } from './services/bollettino-history-view.service';
import { BollettinoHistoryForm } from './types/bollettino-history-form.type';
import { BollettinoHistoryRequest } from './types/bollettino-history-request.type';

@Component({
  selector: 'app-consulta-storico-bollettino-modal',
  imports: [TableComponent, AsyncPipe, DatePipe, ReactiveFormsModule],
  templateUrl: './consulta-storico-bollettino-modal.component.html',
  styleUrl: './consulta-storico-bollettino-modal.component.scss',
})
export class ConsultaStoricoBollettinoModalComponent implements OnInit, AfterViewInit {
  bollettino = input.required<BollettinoResponse>();

  readonly #viewService = inject(BollettinoHistoryViewService);
  readonly #store = inject(Store);
  readonly dialogRef = inject(DynamicDialogRef);

  form: FormGroup<BollettinoHistoryForm>;
  columns?: TableColumn[];

  dataTpl = viewChild('dataTpl', { read: TemplateRef });

  operations$: Observable<ListItem[]>;
  storico$: Observable<StoricoAtto[] | undefined>;

  constructor() {
    this.form = this.#viewService.getForm();
    this.storico$ = this.#store.select(selectActHistory);
    this.operations$ = this.#store.select(selectOperazioni_atto);
  }

  ngOnInit(): void {
    console.log('storico bollettino');
    // this.#store.dispatch(AttoActions.viewActHistory({ request: this.getRequest() }));
    // this.#store.dispatch(GestioneAttoActions.getOperazioniAtto());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataTpl()!);
  }

  exportExcel() {
    console.log('export excel storico bollettino');
    // this.#store.dispatch(BollettinoActions.exportActHistoryExcel({ request: this.getRequest() }));
  }

  getRequest(): BollettinoHistoryRequest {
    const { operationId, operationDate, owner } = this.form.getRawValue();
    return {
      id: this.bollettino().id,
      operationId: operationId ? +operationId : undefined,
      operationDate: operationDate ?? undefined,
      owner: owner ?? undefined,
    };
  }

  search() {
    console.log('ricerca storico bollettino');
    // this.#store.dispatch(AttoActions.viewActHistory({ request: this.getRequest() }));
  }

  reset() {
    this.form = this.#viewService.getForm();
    this.search();
  }
}
