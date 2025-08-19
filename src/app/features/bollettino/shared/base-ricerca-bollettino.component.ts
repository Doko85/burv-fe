import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { TableComponent } from '@components/layout/table/table.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoUserActionsType } from '@features/ricerca-atti/models/atto-user-actions.type';
import { GridData } from '@models/types/grid-data.type';
import { PagingFilter } from '@models/types/pagin-filter.type';
import { Store } from '@ngrx/store';
import { UserSessionService } from '@providers/services/user-session.service';
import { AttoActions } from '@store/actions/atto.actions';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectActionExecuted } from '@store/selectors/atto.selector';
import { AppState } from '@store/states/app.state';

import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { filter, Observable } from 'rxjs';

import { AttiAssociabiliRequest } from '../models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '../models/atti-associabili-search.enum';

@Component({
  selector: 'app-base-ricerca-bollettino',
  template: '',
})
export class BaseRicercaBollettinoComponent {
  protected dialogRef?: DynamicDialogRef;

  columns?: TableColumn[];
  pagingFilter?: PagingFilter;
  cercaAtto$!: Observable<GridData<AttoResponse> | undefined>;
  request: AttiAssociabiliRequest | undefined;
  actions: AttoUserActionsType[] = [];
  searchType!: AttiAssociabiliSearch;

  readonly router = inject(Router);
  readonly store: Store<AppState> = inject(Store);
  readonly destroyRef = inject(DestroyRef);
  readonly userSessionService = inject(UserSessionService);

  tableRef = viewChild(TableComponent, { read: TableComponent });

  get selectedItems(): AttoResponse[] {
    return this.tableRef()?.selectedItems || [];
  }

  constructor(protected dialogService: DialogService) {
    this.store
      .select(selectActionExecuted)
      .pipe(filter((actionExecuted) => !!actionExecuted))
      .subscribe({
        next: () => {
          this.dialogRef?.close();
          this.dialogRef = undefined;
          this.search();
          this.store.dispatch(AttoActions.setActionExecuted({ actionExecuted: false }));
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
    this.store.dispatch(BollettinoActions.getAttiAssociabili({ request: this.getRequest() }));

    // Reset selection when searching, unless resetPaging is false
    // This is to ensure that the table does not keep previous selections when filters change
    // and the user is not changing the page.
    if (resetPaging) {
      this.tableRef()?.resetSelection();
    }
  }

  setRequest(): AttiAssociabiliRequest | undefined {
    return undefined;
  }

  getRequest(): AttiAssociabiliRequest {
    this.handlePagingFilter();

    if (!this.request) {
      this.request = {
        attoAssociableSearchType: this.searchType,
      };
    }

    return {
      ...this.request,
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
}
