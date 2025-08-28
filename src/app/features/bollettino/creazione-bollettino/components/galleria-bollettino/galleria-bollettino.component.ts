import { GridData } from '@models/types/grid-data.type';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectGetGallery } from '@store/selectors/bollettino.selector';
import { AppState } from '@store/states/app.state';

import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';

import { Observable } from 'rxjs';

import { GetGalleryRequest, GetGalleryResponse, IGalleryItem } from '../../models/get-copertina-models';

@Component({
  selector: 'app-galleria-bollettino',
  imports: [DatePipe],
  templateUrl: './galleria-bollettino.component.html',
  styleUrl: './galleria-bollettino.component.scss',
})
export class GalleriaBollettinoComponent implements OnInit {
  gallery: GridData<GetGalleryResponse> | undefined;
  pagedGallery: IGalleryItem[] = [];
  readonly store: Store<AppState> = inject(Store);
  getGallery$: Observable<GridData<GetGalleryResponse> | undefined>;

  constructor() {
    this.getGallery$ = this.store.select(selectGetGallery);
  }

  // Paginazione
  currentPage = 1;
  itemsPerPage = 9;
  totalPages = 0;
  pages: number[] = [];
  visiblePages: number[] = []; // solo quelle da mostrare (max 5)

  ngOnInit(): void {
    //this.gallery = this.mockGallery(); // Dati fittizi
    this.updatePagination();
    this.getGallery();
  }

  getGallery() {
    const req: GetGalleryRequest = {
      pageSize: this.itemsPerPage,
      pageIndex: this.currentPage - 1, // backend vuole 0-based
      fgAssociatedBurv: false,
      fgPubblicato: true,
      numBurv: '',
      orderColumn: '',
      typeOrder: '',
    };

    this.store.dispatch(BollettinoActions.getGallery({ getGalleryRequest: req }));
    this.store.select(selectGetGallery).subscribe((data) => {
      this.gallery = data;

      if (data?.totalCount) {
        this.totalPages = Math.ceil(data.totalCount / this.itemsPerPage);
        this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        this.updatePagesToShow();
      }
    });
  }

  updatePagesToShow(): void {
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > this.totalPages) {
      end = this.totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    this.visiblePages = this.pages.slice(start - 1, end);
  }

  updatePagination(): void {
    if (this.gallery) {
      this.totalPages = Math.ceil(this.gallery?.totalCount / this.itemsPerPage);
      this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.getGallery();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.getGallery();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.getGallery();
    }
  }

  getImageSrc(): string {
    // fallback
    return 'assets/img-placeholder.jpg';
  }
}
