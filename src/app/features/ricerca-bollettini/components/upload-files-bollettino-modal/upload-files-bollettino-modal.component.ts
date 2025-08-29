import { FileSizePipe } from '@components/form/attachments/pipes/file-size.pipe';
import { Ckeditor4WrapperComponent } from '@components/form/ckeditor4-wrapper/ckeditor4-wrapper.component';

import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { UploadFilesBollettinoConfig } from './types/upload-files-bollettino-config.type';
import { UploadFilesBollettinoForm } from './types/upload-files-bollettino-form.type';

@Component({
  selector: 'app-upload-files-bollettino-modal',
  imports: [CKEditorModule, Ckeditor4WrapperComponent, ReactiveFormsModule, FileSizePipe],
  templateUrl: './upload-files-bollettino-modal.component.html',
  styleUrls: ['./upload-files-bollettino-modal.component.scss', '../../../../components/form/attachments/attachments.component.scss'],
})
export class UploadFilesBollettinoModalComponent {
  readonly config: DynamicDialogConfig<UploadFilesBollettinoConfig> = inject(DynamicDialogConfig);
  readonly dialogRef: DynamicDialogRef = inject(DynamicDialogRef);
  form = new FormGroup<UploadFilesBollettinoForm>({ notes: new FormControl<string | null>(null), attachment: new FormControl<File | null>(null) });
  accept = signal<string>('application/pdf;application/vnd.openxmlformats-officedocument.wordprocessingml.document');

  onFileChange(event: Event): void {
    const { files } = event.target as HTMLInputElement;

    this.form.get('attachment')?.setValue(files ? files[0] : null);
  }

  submit(): void {
    if (this.config.data) {
      this.config.data.confirm(this.form.getRawValue());
    }
  }
}
