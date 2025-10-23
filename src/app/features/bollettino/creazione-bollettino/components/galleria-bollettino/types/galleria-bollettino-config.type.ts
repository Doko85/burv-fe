import { GetGalleryResponse } from '@features/bollettino/creazione-bollettino/models/get-copertina-models';

export type GalleriaBollettinoConfig = {
  currentImage?: GetGalleryResponse;
  confirm: (item: GetGalleryResponse | null) => void;
};
