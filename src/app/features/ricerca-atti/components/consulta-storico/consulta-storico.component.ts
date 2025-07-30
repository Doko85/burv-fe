import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { selectOperazioni_atto } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { ListItem } from '@models/types/list-item.type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectActHistory } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { ActHistoryRequest } from './models/act-history-request.type';
import { ConsultaStoricoViewService } from './services/consulta-storico.view.service';

@Component({
  selector: 'app-consulta-storico',
  imports: [ReactiveFormsModule, TableComponent, DatePipe, CommonModule],
  templateUrl: './consulta-storico.component.html',
  styleUrl: './consulta-storico.component.scss',
  providers: [ConsultaStoricoViewService],
})
export class ConsultaStoricoComponent implements OnInit, AfterViewInit {
  atto = input.required<AttoResponse>();

  readonly #viewService = inject(ConsultaStoricoViewService);
  readonly #store = inject(Store);
  readonly dialogRef = inject(DynamicDialogRef);

  form: FormGroup;
  columns?: TableColumn[];

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  operations$: Observable<ListItem[]>;
  storicoAtto$: Observable<StoricoAtto[] | undefined>;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.storicoAtto$ = this.#store.select(selectActHistory);
    this.operations$ = this.#store.select(selectOperazioni_atto);
  }

  ngOnInit(): void {
    this.#store.dispatch(AttoActions.viewActHistory({ request: this.getRequest() }));
    this.#store.dispatch(GestioneAttoActions.getOperazioniAtto());
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
  }

  exportExcel() {
    this.#store.dispatch(AttoActions.exportActHistoryExcel({ request: this.getRequest() }));
  }

  getRequest(): ActHistoryRequest {
    const { operation, operationDate } = this.form.getRawValue();
    return {
      idAtto: this.atto().idAtto,
      operation: operation ? +operation : undefined,
      operationDate,
    };
  }

  search() {
    this.#store.dispatch(AttoActions.viewActHistory({ request: this.getRequest() }));
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
