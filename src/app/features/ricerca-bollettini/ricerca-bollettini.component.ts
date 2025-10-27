import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { BollettinoStates } from '@features/bollettino/creazione-bollettino/models/bollettino-states.enum';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoUserActionsType } from '@features/ricerca-atti/models/atto-user-actions.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';
import { UserSessionService } from '@providers/services/user-session.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import {
  selectActionExecutedBollettino,
  selectRicercaBollettini,
  selectStatiBollettino,
  selectTipologiaBollettino,
} from '@store/selectors/bollettino.selector';
import { AppState } from '@store/states/app.state';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, computed, inject, input, OnInit, Signal, TemplateRef, viewChild, viewChildren, ViewEncapsulation } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Menu, MenuModule } from 'primeng/menu';
import { filter, Observable } from 'rxjs';

import { ConsultaStoricoBollettinoModalComponent } from './components/consulta-storico-bollettino-modal/consulta-storico-bollettino-modal.component';
import { PreviewBollettinoModalComponent } from './components/preview-bollettino-modal/preview-bollettino-modal.component';
import { PreviewBollettinoConfig } from './components/preview-bollettino-modal/types/preview-bollettino-config.type';
import { PreviewBollettinoFormat } from './components/preview-bollettino-modal/types/preview-bollettino-format.type';
import { UploadFilesBollettinoConfig } from './components/upload-files-bollettino-modal/types/upload-files-bollettino-config.type';
import { UploadFilesBollettinoData } from './components/upload-files-bollettino-modal/types/upload-files-bollettino-form.type';
import { UploadFilesBollettinoModalComponent } from './components/upload-files-bollettino-modal/upload-files-bollettino-modal.component';
import { RicercaBollettiniViewService } from './services/ricerca-bollettini-view.service';
import { BollettinoAction } from './types/bollettino-actions.enum';
import { BollettinoRequest } from './types/bollettino-request.type';
import { ActionByState, BollettinoResponse } from './types/bollettino-response.type';
import { BollettinoSearchForm } from './types/bollettino-search-form.type';

@Component({
  selector: 'app-ricerca-bollettini',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, CustomDatePipe, MenuModule, ButtonModule],
  templateUrl: './ricerca-bollettini.component.html',
  styleUrl: './ricerca-bollettini.component.scss',
  providers: [RicercaBollettiniViewService, DialogService],
  encapsulation: ViewEncapsulation.None,
})
export default class RicercaBollettiniComponent implements OnInit, AfterViewInit {
  state = input<number | null>(null);
  dataTpl = viewChild('dataTpl', { read: TemplateRef });
  typeTpl = viewChild('typeTpl', { read: TemplateRef });
  tableRef = viewChild(TableComponent, { read: TableComponent });
  menuList = viewChildren(Menu);

  readonly #dialogService = inject(DialogService);
  readonly #viewService = inject(RicercaBollettiniViewService);
  readonly #store: Store<AppState> = inject(Store);
  readonly #router = inject(Router);
  // readonly #destroyRef = inject(DestroyRef);
  readonly userSessionService = inject(UserSessionService);

  form!: FormGroup<BollettinoSearchForm>;

  states: Signal<ListItem[] | undefined> = toSignal(this.#store.select(selectStatiBollettino), { initialValue: [] });

  types$: Observable<TipologiaBollettino[] | undefined>;
  bollettini$: Observable<GridData<BollettinoResponse> | undefined> | undefined;

  get formIsEmpty(): boolean {
    return Object.entries(this.form.value).every(([, value]) => !value);
  }

  protected dialogRef: DynamicDialogRef | null = null;

  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  actions: AttoUserActionsType[] = [];

  get selectedItems(): AttoResponse[] {
    return this.tableRef()?.selectedItems || [];
  }

  selectedState = computed(() => {
    const state = this.states()?.find((state) => state.value?.toString() === this.state()?.toString());
    return state ?? { text: '' };
  });

  forceSearch = computed(() => !!this.state() && Number(this.state()) !== BollettinoStates.PUBBLICATO);

  constructor() {
    this.types$ = this.#store.select(selectTipologiaBollettino);

    this.#store
      .select(selectActionExecutedBollettino)
      .pipe(
        filter((actionExecuted) => actionExecuted),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: () => {
          this.dialogRef?.close();
          this.dialogRef = null;
          this.search();
          this.#store.dispatch(BollettinoActions.setActionExecuted({ actionExecuted: false }));
        },
      });
  }

  ngOnInit(): void {
    this.form = this.#viewService.getForm(this.state());
    this.#store.dispatch(BollettinoActions.getTipologiaBollettino({ idtypebollettino: null }));
    this.#store.dispatch(BollettinoActions.getStatiBollettino());
    // reset store cached data
    this.#store.dispatch(BollettinoActions.getRicercaBollettiniSuccess({ ricercaBollettini: { values: [], totalCount: 0 } }));

    if (this.forceSearch()) {
      this.search();
    }
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataTpl()!, this.typeTpl()!, this.state()!);
    this.bollettini$ = this.#store.select(selectRicercaBollettini);
  }

  reset(): void {
    this.form = this.#viewService.getForm(this.state());
    this.#store.dispatch(BollettinoActions.resetRicercaBollettini());
  }

  onPageChanged(paginator: Paginator) {
    if (!this.pagingFilter) {
      this.pagingFilter = {};
    }
    this.pagingFilter.pageIndex = paginator.currentPage;
    this.pagingFilter.pageSize = paginator.pageSize;
    this.search(false);
  }

  // changing filters always resets paging, on page change it does not
  search(resetPaging = true) {
    if (resetPaging && this.pagingFilter) {
      this.pagingFilter.pageIndex = 0;
    }
    const request = this.getRequest();
    this.#store.dispatch(BollettinoActions.getRicercaBollettini({ request }));

    // Reset selection when searching, unless resetPaging is false
    // This is to ensure that the table does not keep previous selections when filters change
    // and the user is not changing the page.
    if (resetPaging) {
      this.tableRef()?.resetSelection();
    }
  }

  getRequest(): BollettinoRequest {
    this.handlePagingFilter();
    const { lst_idsState, lst_idsTipology, datePublish, descrizione, numBurv } = this.form.getRawValue();
    const inputState = Number(this.state());
    const request = {
      lst_idsState: lst_idsState ? [lst_idsState] : inputState ? [inputState] : undefined,
      lst_idsTipology: lst_idsTipology ? [lst_idsTipology] : undefined,
      datePublish: datePublish || undefined,
      descrizione: descrizione || undefined,
      numBurv: numBurv || undefined,
      ...this.pagingFilter,
    };

    return request as BollettinoRequest;
  }

  handlePagingFilter() {
    if (!this.pagingFilter) {
      this.pagingFilter = createPaginator();
    }

    if (!this.pagingFilter.pageIndex) {
      this.pagingFilter.pageIndex = 0;
    }

    if (!this.pagingFilter.pageSize) {
      this.pagingFilter.pageSize = 10;
    }
  }

  handleClickAction(azione: ActionByState, bollettino: BollettinoResponse): void {
    const actionDescr = azione.azioneDescr.toLocaleLowerCase();

    if (actionDescr === 'da confermare') {
      const data: ConfirmDialogConfig = {
        message: 'Sei sicuro di impostare il bollettino come "Da Confermare"?',
        confirmLabel: 'Conferma',
        rejectLabel: 'Annulla',
        confirm: () => {
          console.log('Da confermare bollettino', bollettino);
          this.#store.dispatch(
            BollettinoActions.updateStatus({
              id: bollettino.id,
              request: { typeId: bollettino.tipoBollettinoId, subTypeId: bollettino.sottoTipoBollettinoId },
              action: BollettinoAction.DaConfermare,
            }),
          );
        },
      };

      this.confirm(bollettino, data);
    }

    if (actionDescr === 'conferma') {
      const data: ConfirmDialogConfig = {
        message: 'Sei sicuro di confermare il bollettino? Dopo la conferma, il Bollettino non sarà più modificabile.',
        confirmLabel: 'Conferma',
        rejectLabel: 'Annulla',
        confirm: () => {
          console.log('Conferma bollettino', bollettino);
          this.#store.dispatch(
            BollettinoActions.updateStatus({
              id: bollettino.id,
              request: { typeId: bollettino.tipoBollettinoId, subTypeId: bollettino.sottoTipoBollettinoId },
              action: BollettinoAction.Conferma,
            }),
          );
        },
      };

      this.confirm(bollettino, data);
    }

    if (actionDescr === 'anteprima') {
      this.preview(bollettino);
    }

    if (actionDescr === 'pubblica su internet') {
      const data: ConfirmDialogConfig = {
        message: 'Confermi di voler pubblicare il bollettino? Questa azione non è reversibile',
        confirmLabel: 'Pubblica su Internet',
        rejectLabel: 'Annulla',
        selectable: true,
        selectionLabel: 'Deselezionare nel caso in cui non vuole inviare la Newsletter',
        selectionInitialValue: true,
        confirm: (selected: boolean | undefined) => {
          console.log('conferma azione Pubblica su Internet', bollettino);
          console.log('pubblica su internet selection value', selected);
          this.#store.dispatch(
            BollettinoActions.updateStatus({
              id: bollettino.id,
              request: { typeId: bollettino.tipoBollettinoId, subTypeId: bollettino.sottoTipoBollettinoId },
              action: BollettinoAction.Pubblica,
            }),
          );
        },
      };

      this.confirm(bollettino, data);
    }

    if (actionDescr === 'dettaglio') {
      this.#router.navigateByUrl('/Bollettino/Composizione/' + bollettino.id);
    }
  }

  handleChangeAction(azione: ActionByState, bollettino: BollettinoResponse): void {
    switch (azione.azioneDescr) {
      case 'Consulta Storico': {
        this.dialogRef = this.#dialogService.open(ConsultaStoricoBollettinoModalComponent, {
          inputValues: { bollettino },
          header: 'Consulta Storico Bollettino',
          width: '70%',
          modal: true,
        });
        break;
      }

      case 'Elimina': {
        const data = {
          message: `Sei sicuro di voler eliminare il Bollettino? Questa azione non è reversibile.`,
          confirmLabel: 'Elimina',
          rejectLabel: 'Annulla',
          confirm: () => {
            this.#store.dispatch(
              BollettinoActions.deleteBollettino({
                id: bollettino.id,
                idType: bollettino.tipoBollettinoId,
                idSubType: bollettino.sottoTipoBollettinoId,
              }),
            );
          },
        };

        this.confirm(bollettino, data);
        break;
      }

      case 'Rivedi': {
        const data = {
          // bind property previousState when available
          message: `Sei sicuro di voler riportare il Bollettino allo stato precedente – ${bollettino.descrizioneStatoPrecedente} -? Questa azione annullerà eventuali progressi fatti.`,
          confirmLabel: 'Riporta allo stato precedente',
          rejectLabel: 'Annulla',
          confirm: () => {
            this.#store.dispatch(
              BollettinoActions.updateStatus({
                id: bollettino.id,
                request: { typeId: bollettino.tipoBollettinoId, subTypeId: bollettino.sottoTipoBollettinoId },
                action: BollettinoAction.Rivedi,
              }),
            );
          },
        };

        this.confirm(bollettino, data);
        break;
      }
      case 'Report': {
        this.#store.dispatch(BollettinoActions.reportExcel({ id: bollettino.id }));
        break;
      }
      case 'Upload file': {
        this.uploadFiles(bollettino);
        break;
      }
    }
    console.log('handleChangeAction', azione, bollettino);
  }

  getActionClass(azione: ActionByState): string {
    return this.#viewService.getActionClass(azione);
  }

  confirm(bollettino: BollettinoResponse, data: ConfirmDialogConfig): void {
    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      width: '30%',
      modal: true,
    });
  }

  preview(bollettino: BollettinoResponse): void {
    const { id } = bollettino;
    const data: PreviewBollettinoConfig = {
      confirm: (format: PreviewBollettinoFormat | null) => {
        switch (format) {
          case 'PDF':
            this.#store.dispatch(BollettinoActions.previewPdfById({ id }));
            break;
          case 'HTML':
            this.#store.dispatch(BollettinoActions.previewHtmlById({ id }));
            break;
          default:
            break;
        }
      },
    };

    this.dialogRef = this.#dialogService.open(PreviewBollettinoModalComponent, {
      data,
      width: '40%',
      modal: true,
    });
  }

  uploadFiles(bollettino: BollettinoResponse): void {
    const data: UploadFilesBollettinoConfig = {
      confirm: (body: UploadFilesBollettinoData) => {
        console.log(body, bollettino);
      },
    };

    this.dialogRef = this.#dialogService.open(UploadFilesBollettinoModalComponent, {
      data,
      header: 'Caricamento file',
      width: '60%',
      height: '70%',
      modal: true,
      closable: true,
    });
  }

  getBollettinoMenuItems(bollettino: BollettinoResponse): MenuItem[] {
    if (bollettino.azioniStatoDdl.length) {
      return bollettino.azioniStatoDdl.reduce(
        (acc: MenuItem[], azione: ActionByState) => {
          acc[0].items?.push({
            label: azione.azioneDescr,
            command: () => {
              this.handleChangeAction(azione, bollettino);
            },
            icon: this.getActionClass(azione),
          });
          return acc;
        },
        [{ label: 'Altre azioni', items: [] as MenuItem[] } as MenuItem],
      );
    } else {
      return [];
    }
  }

  onMenuShow(menu: Menu, row: BollettinoResponse): void {
    menu.model = this.getBollettinoMenuItems(row);

    this.menuList().forEach((m: Menu) => {
      if (m.id !== menu.id && m.overlayVisible) {
        m.hide();
      }
    });
  }
}
