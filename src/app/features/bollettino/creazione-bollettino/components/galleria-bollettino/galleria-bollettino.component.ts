import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { PaginatorComponent } from '@components/layout/paginator/paginator.component';
import { GridData } from '@models/types/grid-data.type';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectGetGallery } from '@store/selectors/bollettino.selector';
import { AppState } from '@store/states/app.state';

import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal, viewChildren } from '@angular/core';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { GetGalleryRequest, GetGalleryResponse } from '../../models/get-copertina-models';
import { GalleryItemComponent } from './gallery-item/gallery-item.component';
import { GalleriaBollettinoConfig } from './types/galleria-bollettino-config.type';

@Component({
  selector: 'app-galleria-bollettino',
  imports: [AsyncPipe, GalleryItemComponent, PaginatorComponent],
  templateUrl: './galleria-bollettino.component.html',
  styleUrl: './galleria-bollettino.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleriaBollettinoComponent implements OnInit {
  readonly store: Store<AppState> = inject(Store);
  readonly config: DynamicDialogConfig<GalleriaBollettinoConfig> = inject(DynamicDialogConfig);
  readonly ref = inject(DynamicDialogRef);

  get data(): GalleriaBollettinoConfig | undefined {
    return this.config.data;
  }

  gallery$: Observable<GridData<GetGalleryResponse> | undefined>;
  selectedImage = signal<number | null>(null);

  elements = viewChildren<GalleryItemComponent>(GalleryItemComponent);

  constructor() {
    this.gallery$ = this.store.select(selectGetGallery);
  }

  ngOnInit(): void {
    this.getGallery();
  }

  getGallery(pageIndex = 0, pageSize = 5): void {
    const getGalleryRequest: GetGalleryRequest = {
      pageSize,
      pageIndex,
      fgAssociatedBurv: false,
      fgPubblicato: true,
      numBurv: '',
      orderColumn: '',
      typeOrder: '',
    };

    this.store.dispatch(BollettinoActions.getGallery({ getGalleryRequest }));
  }

  paginationChange(event: Paginator): void {
    this.getGallery(event.currentPage, event.pageSize);
  }

  handleSelection(id: number): void {
    this.selectedImage.set(id);
    this.elements().forEach((e) => e.isSelected.set(e.item().idGallery === id));
  }
}
