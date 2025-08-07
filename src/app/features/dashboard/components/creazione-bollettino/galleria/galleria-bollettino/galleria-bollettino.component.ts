import { GridData } from '@models/types/grid-data.type';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectGetGallery } from '@store/selectors/bollettino.selector';
import { AppState } from '@store/states/app.state';

import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';

import { Observable } from 'rxjs';

import { GetGalleryRequest, GetGalleryResponse, IGalleryItem } from '../../Models/get-copertina-models';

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

  ngOnInit(): void {
    //this.gallery = this.mockGallery(); // Dati fittizi
    this.updatePagination();
    this.getGallery();
  }

  getGallery() {
    const req: GetGalleryRequest = {
      pageSize: 9,
      fgAssociatedBurv: false,
      fgPubblicato: false,
      numBurv: '',
      orderColumn: '',
      pageIndex: 0,
      typeOrder: '',
    };
    this.store.dispatch(BollettinoActions.getGallery({ getGalleryRequest: req }));
    this.store.select(selectGetGallery).subscribe((data) => {
      console.log('Risultato ricevuto da GetGallery');
      console.log(data);
      this.gallery = data;
    });
  }

  mockGallery(): IGalleryItem[] {
    const items = [];
    for (let i = 1; i <= 1; i++) {
      items.push({
        idGallery: i,
        descrLuogo: 'Luogo ' + i,
        descrDidascalia: 'Didascalia ' + i,
        descrArchivio: 'Archivio ' + i,
        fileName: `foto${i}.jpg`,
        imgByte: '',
        pathFileRemoto: '',
        dataModifica: new Date(),
        email: 'esempio@example.com',
        fgPubblicato: true,
        descrSoggetto: `Soggetto ${i}`,
        numBurv: '' + i,
      });
    }
    return items;
  }

  updatePagination(): void {
    /*   this.totalPages = Math.ceil(this.gallery.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.pagedGallery = this.gallery.slice(start, end);
    console.log(JSON.stringify(this.pagedGallery)) */
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePagination();
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  getImageSrc(): string {
    // fallback
    return 'assets/img-placeholder.jpg';
  }
}
