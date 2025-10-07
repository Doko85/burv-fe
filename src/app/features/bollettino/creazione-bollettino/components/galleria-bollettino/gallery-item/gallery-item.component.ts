import { GetGalleryResponse } from '@features/bollettino/creazione-bollettino/models/get-copertina-models';

import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery-item',
  imports: [DatePipe],
  templateUrl: './gallery-item.component.html',
  styleUrl: './gallery-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryItemComponent {
  item = input.required<GetGalleryResponse>();
  selectedImage = output<number>();
  readonly #sanitizer = inject(DomSanitizer);

  isSelected = signal<boolean>(false);
  src = computed(() => {
    const objectURL = this.item().imgByte ?? 'assets/img-placeholder.jpg';
    return this.#sanitizer.bypassSecurityTrustUrl(objectURL);
  });
}
