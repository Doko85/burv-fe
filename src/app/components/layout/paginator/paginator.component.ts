import { createPaginator, Paginator } from '@components/layout/paginator/models/paginator.view';

import { Component, computed, input, output } from '@angular/core';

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

  constructor() {
    console.log(this.paginator());
  }

  get totalPages(): number {
    return Math.ceil(this.paginator().totalCount / this.paginator().pageSize);
  }

  get visiblePages(): number[] {
    const total = this.totalPages;
    if (total === 0) return [];

    const half = Math.floor(this.paginator().maxVisiblePages / 2);
    let start = Math.max(this.paginator().currentPage - half, 0);
    let end = start + this.paginator().maxVisiblePages - 1;

    if (end >= total) {
      end = total - 1;
      start = Math.max(end - this.paginator().maxVisiblePages + 1, 0);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  selectPage(page: number, event: Event) {
    event.preventDefault();
    if (page >= 0 && page <= this.totalPages && page !== this.paginator().currentPage) {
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
