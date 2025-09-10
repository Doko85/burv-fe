import { PreviewBollettinoFormat } from './preview-bollettino-format.type';

export type PreviewBollettinoConfig = {
  confirm: (selectedFormat: PreviewBollettinoFormat | null) => void;
};
