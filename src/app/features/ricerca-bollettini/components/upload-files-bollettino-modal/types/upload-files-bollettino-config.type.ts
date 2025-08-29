import { UploadFilesBollettinoData } from './upload-files-bollettino-form.type';

export type UploadFilesBollettinoConfig = {
  confirm: (data: UploadFilesBollettinoData) => void;
};
