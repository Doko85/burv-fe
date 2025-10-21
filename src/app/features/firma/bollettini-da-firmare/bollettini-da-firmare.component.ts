import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
import { AttoActions } from '@store/actions/atto.actions';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectActionExecuted } from '@store/selectors/atto.selector';
import { selectBollettiniDaFirmare, selectTipologiaBollettino } from '@store/selectors/bollettino.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { filter, Observable } from 'rxjs';

import { FirmaBollettinoComponent } from '../firma-bollettino/firma-bollettino.component';
import { BollettinoDaFirmareRequest } from '../models/bollettino-da-firmare-request.type';
import { BollettiniDaFirmareViewService } from './services/bollettini-da-firmare.view.service';

@Component({
  selector: 'app-bollettini-da-firmare',
  imports: [CommonModule, ReactiveFormsModule, TableComponent, CustomDatePipe],
  templateUrl: './bollettini-da-firmare.component.html',
  styleUrl: './bollettini-da-firmare.component.scss',
  providers: [BollettiniDaFirmareViewService],
})
export default class BollettiniDaFirmareComponent implements OnInit, AfterViewInit {
  readonly #store = inject(Store);
  readonly #viewService = inject(BollettiniDaFirmareViewService);
  readonly #dialogService = inject(DialogService);
  dialogRef: DynamicDialogRef | null = null;
  readonly #destroyRef = inject(DestroyRef);

  dataPubblicazioneTpl = viewChild('dataPubblicazioneTpl', { read: TemplateRef });

  bollettiniDaFirmare$!: Observable<GridData<BollettinoDaFirmare> | undefined>;
  tipologiaBollettino$: Observable<TipologiaBollettino[] | undefined>;

  form!: FormGroup;

  columns?: TableColumn[];

  pagingFilter?: PagingFilter;

  constructor() {
    this.form = this.#viewService.getEmptyForm();
    this.tipologiaBollettino$ = this.#store.select(selectTipologiaBollettino);
    this.bollettiniDaFirmare$ = this.#store.select(selectBollettiniDaFirmare);
  }

  ngOnInit(): void {
    this.#store.dispatch(BollettinoActions.getTipologiaBollettino({ idtypebollettino: null }));

    this.#store
      .select(selectActionExecuted)
      .pipe(
        filter((actionExecuted) => !!actionExecuted?.succeded),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe({
        next: () => {
          this.dialogRef?.close();
          this.dialogRef = null;
          this.#store.dispatch(AttoActions.setActionExecuted({ actionExecuted: { succeded: false } }));
        },
      });
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataPubblicazioneTpl()!);
    this.#store.dispatch(BollettinoActions.getBollettiniDaFirmare(this.getRequest()));
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }

  search() {
    this.#store.dispatch(BollettinoActions.getBollettiniDaFirmare(this.getRequest()));
  }

  onPageChanged(paginator: Paginator) {
    if (!this.pagingFilter) {
      this.pagingFilter = {};
    }
    this.pagingFilter.pageIndex = paginator.currentPage;
    this.pagingFilter.pageSize = paginator.pageSize;
    this.search();
  }

  firma(row: BollettinoDaFirmare) {
    this.dialogRef = this.#dialogService.open(FirmaBollettinoComponent, {
      data: {
        bollettino: row,
        onConfirm: (alias: string, pin: string) => {
          console.log(alias, pin);
          this.#store.dispatch(BollettinoActions.firmaBollettino({ id: row.id_bollettino, alias, pin }));
        },
      },
      header: 'Firma Bollettino',
      width: '70%',
    });
  }

  anteprima(row: BollettinoDaFirmare) {
    console.log('Anteprima', row);
  }

  getRequest(): BollettinoDaFirmareRequest {
    return {
      numero: this.form.get('numero')?.value,
      descrizione: this.form.get('descrizione')?.value,
      tipologia_id: this.form.get('tipologia')?.value,
      data_pubblicazione: this.form.get('dataPubblicazione')?.value,
      ...this.pagingFilter,
    };
  }
}
