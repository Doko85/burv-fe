import { PagingFilter } from '@models/types/pagin-filter.type';

import { Component, computed, input, output } from '@angular/core';

import { createPaginator, Paginator } from './models/paginator.view';

@Component({
  selector: 'app-paginator',
  imports: [],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
})
export class PaginatorComponent {
  readonly paginatorInput = input<Partial<Paginator>>();

  readonly paginator = computed(() => createPaginator(this.paginatorInput()));

  paginatorChange = output<Paginator>();

  get totalPages(): number {
    return Math.ceil(this.paginator().totalItems / this.paginator().pageSize);
  }

  getPagingFilter(): PagingFilter {
    return {
      pageIndex: this.paginator().currentPage,
      pageSize: this.paginator().pageSize,
    };
  }

  get visiblePages(): number[] {
    const total = this.totalPages;
    if (total === 0) return [];

    const half = Math.floor(this.paginator().maxVisiblePages / 2);
    let start = Math.max(this.paginator().currentPage - half, 1);
    let end = start + this.paginator().maxVisiblePages - 1;

    if (end > total) {
      end = total;
      start = Math.max(end - this.paginator().maxVisiblePages + 1, 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i) ?? 1;
  }

  selectPage(page: number, event: Event) {
    event.preventDefault();
    if (page >= 1 && page <= this.totalPages && page !== this.paginator().currentPage) {
      this.paginator().currentPage = page;
      this.paginatorChange.emit(this.paginator());
    }
  }

  onPageSizeChange(event: Event) {
    const newSize = parseInt((event.target as HTMLSelectElement).value, 10);
    if (!isNaN(newSize) && newSize > 0) {
      this.paginator().pageSize = newSize;
      this.paginator().currentPage = 1;
      this.paginatorChange.emit(this.paginator());
    }
  }
}
