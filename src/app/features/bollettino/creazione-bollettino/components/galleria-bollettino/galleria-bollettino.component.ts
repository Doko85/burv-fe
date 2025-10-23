import { Paginator } from '@components/layout/paginator/models/paginator.view';
import { PaginatorComponent } from '@components/layout/paginator/paginator.component';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectGetGallery } from '@store/selectors/bollettino.selector';
import { AppState } from '@store/states/app.state';

import { ChangeDetectionStrategy, Component, effect, inject, OnInit, signal, viewChildren } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { GetGalleryRequest, GetGalleryResponse } from '../../models/get-copertina-models';
import { GalleryItemComponent } from './gallery-item/gallery-item.component';
import { GalleriaBollettinoConfig } from './types/galleria-bollettino-config.type';

@Component({
  selector: 'app-galleria-bollettino',
  imports: [GalleryItemComponent, PaginatorComponent],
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

  gallery = toSignal(this.store.select(selectGetGallery));
  selectedImage = signal<GetGalleryResponse | null>(null);

  elements = viewChildren<GalleryItemComponent>(GalleryItemComponent);

  constructor() {
    effect(() => {
      const gallery = this.gallery();
      const selectedImage = this.selectedImage();

      if (this.data?.currentImage && !selectedImage && gallery?.values.length) {
        this.elements().forEach((e) => e.isSelected.set(e.item().idGallery === this.data?.currentImage?.idGallery));
      }
    });
  }

  ngOnInit(): void {
    this.getGallery();
  }

  getGallery(pageIndex = 0, pageSize = 10): void {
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

  handleSelection(item: GetGalleryResponse): void {
    this.selectedImage.set(item);
    this.elements().forEach((e) => e.isSelected.set(e.item().idGallery === item.idGallery));
  }
}
