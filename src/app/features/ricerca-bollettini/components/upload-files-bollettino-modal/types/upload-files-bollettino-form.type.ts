import { FormControl, FormGroup } from '@angular/forms';

export type UploadFilesBollettinoForm = {
  notes: FormControl<string | null>;
  attachment: FormControl<File | null>;
};

export type UploadFilesBollettinoData = ReturnType<FormGroup<UploadFilesBollettinoForm>['getRawValue']>;
