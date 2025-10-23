import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { ConsultaStoricoComponent } from '@features/ricerca-atti/components/consulta-storico/consulta-storico.component';
import { RifiutaAttoSimpleComponent } from '@features/ricerca-atti/components/rifiuta-atto-simple/rifiuta-atto-simple.component';
import { RifiutaAttoComponent } from '@features/ricerca-atti/components/rifiuta-atto/rifiuta-atto.component';
import { SendActModalComponent } from '@features/ricerca-atti/components/send-act-modal/send-act-modal.component';
import { SendActModalData } from '@features/ricerca-atti/components/send-act-modal/types/send-act-data.type';
import { ValidaAssociaComponent } from '@features/ricerca-atti/components/valida-associa/valida-associa.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { AttoUserActions, AttoUserActionsType } from '@features/ricerca-atti/models/atto-user-actions.type';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { Roles } from '@models/roles';
import { GridData } from '@models/types/grid-data.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { NotifService } from '@providers/services/notif.service';
import { UserSessionService } from '@providers/services/user-session.service';
import { AttoActions } from '@store/actions/atto.actions';
import { selectActionExecuted } from '@store/selectors/atto.selector';
import { AppState } from '@store/states/app.state';

import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { filter, Observable } from 'rxjs';

@Component({
  selector: 'app-base-ricerca',
  template: '',
})
export class BaseRicercaComponent {
  protected dialogRef: DynamicDialogRef | null = null;

  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  attoRequest: CercaAttoRequest | undefined;
  actions: AttoUserActionsType[] = [];
  attoSearchType!: AttoSearchType;

  readonly router = inject(Router);
  readonly dialogService = inject(DialogService);
  readonly store: Store<AppState> = inject(Store);
  readonly destroyRef = inject(DestroyRef);
  readonly userSessionService = inject(UserSessionService);
  readonly notifService = inject(NotifService);

  tableRef = viewChild(TableComponent, { read: TableComponent });

  get selectedItems(): AttoResponse[] {
    return this.tableRef()?.selectedItems || [];
  }

  constructor() {
    this.store
      .select(selectActionExecuted)
      .pipe(filter((actionExecuted) => !!actionExecuted?.succeded))
      .subscribe({
        next: () => {
          this.dialogRef?.close();
          this.dialogRef = null;
          this.search();
          this.store.dispatch(AttoActions.setActionExecuted({ actionExecuted: { succeded: false } }));
        },
        error: (error) => console.error('Error fetching action executed state:', error),
      });

    this.actions = [...(this.userSessionService.selectedRole()?.functionalities as AttoUserActionsType[])];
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
    this.setRequest();
    this.store.dispatch(AttoActions.getCercaAtto({ request: this.getRequest() }));

    // Reset selection when searching, unless resetPaging is false
    // This is to ensure that the table does not keep previous selections when filters change
    // and the user is not changing the page.
    if (resetPaging) {
      this.tableRef()?.resetSelection();
    }
  }

  setRequest(): CercaAttoRequest | undefined {
    return undefined;
  }

  getRequest(): CercaAttoRequest {
    this.handlePagingFilter();

    if (!this.attoRequest) {
      this.attoRequest = {
        attoSearchType: this.attoSearchType,
      };
    }

    return {
      ...this.attoRequest,
      ...this.pagingFilter,
    };
  }

  handlePagingFilter() {
    if (!this.pagingFilter) {
      this.pagingFilter = createPaginator();
    } else if (!this.pagingFilter.pageIndex) {
      this.pagingFilter.pageIndex = 0;
    } else if (!this.pagingFilter.pageSize) {
      this.pagingFilter.pageSize = 10;
    }
  }

  rejectItem(atto: AttoResponse) {
    if (this.actions.includes(AttoUserActions.Rifiuta)) {
      this.dialogRef = this.dialogService.open(RifiutaAttoComponent, {
        inputValues: { id_atto: atto.idAtto },
        header: `Rifiuta Atto ${atto.numAtto ?? ''}`,
        width: '80%',
        modal: true,
      });
    }
  }
  // #region Massive Actions
  validateMany(atto?: AttoResponse): void {
    const atti: AttoResponse[] = atto ? [atto] : structuredClone(this.tableRef()?.getSelectedItems()) || [];
    if (atti.length === 0) {
      return;
    }

    this.dialogRef = this.dialogService.open(ValidaAssociaComponent, {
      data: {
        atti,
        onConfirm: (numBollettino: number) => {
          this.store.dispatch(AttoActions.validateActsAsync({ ids: atti.map((atto) => atto.idAtto), numBollettino }));
        },
        onClose: () => {
          this.dialogRef?.close();
          this.search();
        },
      },
      header: 'Valida/Associa Atto',
      width: '70%',
      modal: true,
    });
  }

  rejectMany(atto?: AttoResponse): void {
    if (
      !this.tableRef()?.getSelectedItems() ||
      this.tableRef()!
        .getSelectedItems()
        ?.findIndex((x) => x.source === 'BURV') >= 0
    ) {
      this.notifService.addNotification('Azione non possibile in quanto selezionati atti non rifiutabili', 'danger', 10000);
      return;
    }
    const atti: AttoResponse[] = atto ? [atto] : structuredClone(this.tableRef()?.getSelectedItems()) || [];

    if (atti.length === 0) {
      return;
    }

    let message = 'Rifiuta atti';
    if (atti.length === 1) {
      message = 'Rifiuta atto';
    }

    if (this.actions.includes(AttoUserActions.Rifiuta)) {
      this.dialogRef = this.dialogService.open(RifiutaAttoSimpleComponent, {
        inputValues: { acts_ids: atti.map((atto) => atto.idAtto) },
        header: message,
        width: '80%',
        modal: true,
      });
    }
  }

  removeMany(): void {
    if (
      !this.tableRef()?.getSelectedItems() ||
      this.tableRef()!
        .getSelectedItems()
        ?.findIndex((x) => !x.canDelete) >= 0
    ) {
      this.notifService.addNotification('Azione non possibile in quanto selezionati atti di parte I', 'danger', 10000);
      return;
    }
    const atti: AttoResponse[] = structuredClone(this.tableRef()?.getSelectedItems()) || [];
    let message = 'Sei sicuro di voler eliminare i ' + this.tableRef()?.getSelectedItems().length + ' atti selezionati?';
    if (this.tableRef()?.getSelectedItems().length == 1) {
      message = "Sei sicuro di voler eliminare l'atto con codice interno " + this.tableRef()?.getSelectedItems()[0].idAtto + '?';
    }
    const data: ConfirmDialogConfig = {
      message: message,
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        this.store.dispatch(AttoActions.deleteActsAsync({ ids: atti.map((atto) => atto.idAtto) }));
      },
    };

    this.dialogRef = this.dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Conferma eliminazione atti selezionati',
      width: '30%',
      modal: true,
    });
  }
  // #endregion

  // #region Single Actions
  edit(atto: AttoResponse) {
    if (
      this.actions.includes(AttoUserActions.Modifica) &&
      atto.fkStato &&
      ((!this.isInserzionista && atto.fkStato !== 12) || (this.isInserzionista && [1, 12].includes(atto.fkStato)))
    ) {
      this.router.navigateByUrl('/modifica-atto/' + atto.idAtto);
    }
  }

  viewHistory(atto: AttoResponse) {
    if (this.actions.includes(AttoUserActions.Storico)) {
      this.dialogRef = this.dialogService.open(ConsultaStoricoComponent, {
        inputValues: { atto },
        header: 'Consulta Storico Atto',
        width: '80%',
        height: '80%',
        modal: true,
      });
    }
  }

  pdfPreview(atto: AttoResponse) {
    this.store.dispatch(AttoActions.pDFPreviewById({ id: atto.idAtto, attachments: false }));
    // if (this.actions.includes(AttoUserActions.Anteprima)) {
    //   const data: ConfirmDialogConfig = {
    //     message: "Scaricare l'anteprima in PDF dell'atto selezionato?",
    //     selectable: true,
    //     selectionLabel: 'Scarica anche gli allegati',
    //     confirmLabel: 'Conferma',
    //     rejectLabel: 'Annulla',
    //     confirm: (selected: boolean | undefined) => {
    //       this.store.dispatch(AttoActions.pDFPreviewById({ id: atto.idAtto, attachments: selected ?? false }));
    //     },
    //   };
    //   this.dialogRef = this.dialogService.open(ConfirmDialogComponent, {
    //     data,
    //     header: `Download anteprima PDF atto n°${atto.numAtto}`,
    //     width: '30%',
    //     modal: true,
    //   });
    // }
  }

  htmlPreview(atto: AttoResponse) {
    if (this.actions.includes(AttoUserActions.Anteprima)) {
      const data: ConfirmDialogConfig = {
        message: "Scaricare l'anteprima in HTML dell'atto selezionato?",
        selectable: true,
        selectionLabel: 'Scarica anche gli allegati',
        confirmLabel: 'Conferma',
        rejectLabel: 'Annulla',
        confirm: (selected: boolean | undefined) => {
          this.store.dispatch(AttoActions.hTMLPreviewById({ id: atto.idAtto, attachments: selected ?? false }));
        },
      };
      this.dialogRef = this.dialogService.open(ConfirmDialogComponent, {
        data,
        header: `Download anteprima HTML atto n°${atto.numAtto}`,
        width: '30%',
        modal: true,
      });
    }
  }

  remove(atto: AttoResponse) {
    if (this.actions.includes(AttoUserActions.Elimina)) {
      const data: ConfirmDialogConfig = {
        message: "Sei sicuro di voler eliminare l'atto selezionato?",
        confirmLabel: 'Conferma',
        rejectLabel: 'Annulla',
        confirm: () => {
          this.store.dispatch(AttoActions.deleteAct({ id: atto.idAtto }));
        },
      };
      this.dialogRef = this.dialogService.open(ConfirmDialogComponent, {
        data,
        header: `Conferma eliminazione atto con Codice Interno ${atto.idAtto}`,
        width: '30%',
        modal: true,
      });
    }
  }

  toggleAttachableStatus() {
    if (this.actions.includes(AttoUserActions.AssociaAlPersonale)) {
      const atti = structuredClone(this.tableRef()?.getSelectedItems()) || [];
      this.store.dispatch(AttoActions.toggleAttachableStatusActsAsync({ ids: atti.map((atto) => atto.idAtto) }));
    }
  }

  send(atto: AttoResponse): void {
    if (this.actions.includes(AttoUserActions.Invia)) {
      const data: SendActModalData = {
        atto,
        confirm: () => {
          this.store.dispatch(AttoActions.sendActById({ id: atto.idAtto }));
        },
      };
      this.dialogRef = this.dialogService.open(SendActModalComponent, { data, header: `Invio Atto in Validazione`, width: '50%', modal: true });
    }
  }
  // #endregion

  get isInserzionista(): boolean {
    return this.userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase();
  }
}
