import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Paginator } from './models/paginator.view';

@Component({
  selector: 'app-paginator',
  imports: [],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss'
})
export class PaginatorComponent {
  @Input() paginator: Paginator = new Paginator();
  @Output() pageChange = new EventEmitter<number>();

  get totalPages(): number {
    return Math.ceil(this.paginator.totalItems / this.paginator.pageSize);
  }

  get visiblePages(): number[] {
    const total = this.totalPages;
    const half = Math.floor(this.paginator.maxVisiblePages / 2);
    let start = Math.max(this.paginator.currentPage - half, 1);
    let end = start + this.paginator.maxVisiblePages - 1;

    if (end > total) {
      end = total;
      start = Math.max(end - this.paginator.maxVisiblePages + 1, 1);
    }

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  selectPage(page: number, event: Event) {
    event.preventDefault();
    if (page >= 1 && page <= this.totalPages && page !== this.paginator.currentPage) {
      this.paginator.currentPage = page;
      this.pageChange.emit(page);
    }
  }

}
