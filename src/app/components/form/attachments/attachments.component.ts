import { NgTemplateOutlet } from '@angular/common';
import { Component, Input, input, output, ViewEncapsulation } from '@angular/core';

import { AlertType } from './models/alert.type';
import { FileSizePipe } from './pipes/file-size.pipe';

@Component({
  selector: 'app-attachments',
  imports: [FileSizePipe, NgTemplateOutlet],
  templateUrl: './attachments.component.html',
  styleUrl: './attachments.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AttachmentsComponent {
  fieldName = input.required<string, string>({ transform: (value: string) => `file_upload_${value}` });
  maxFileSize = input.required<number>();
  @Input() maxFiles: number | undefined = undefined;
  accept = input<string>('application/pdf');

  fileRemoved = output<File>();

  selectedFiles: File[] = [];
  errors: Partial<Record<AlertType, File[]>> = {};

  onSelectedFiles(event: Event): void {
    const { files } = event.target as HTMLInputElement;
    if (files) {
      Array.from(files).forEach((file) => {
        if (this.fileHasError(file)) {
          this.handleError(file);
        } else {
          this.selectedFiles.push(file);
        }
      });
    }
  }

  onRemoveFile(index: number): void {
    const fileToRemove = this.selectedFiles.splice(index, 1)[0];
    this.fileRemoved.emit(fileToRemove);
  }

  onRemoveError(index: number, type: AlertType): void {
    const errors = this.errors[type];
    errors?.splice(index, 1);
  }

  private fileHasError(file: File): boolean {
    return file.size > this.maxFileSize() || !this.accept().includes(file.type) || (!!this.maxFiles && this.selectedFiles.length >= this.maxFiles);
  }

  private handleError(file: File): void {
    if (file.size > this.maxFileSize()) {
      const sizeErrors = this.errors.size || [];
      sizeErrors.push(file);
      this.errors.size = sizeErrors;
    } else if (!this.accept().includes(file.type)) {
      const extensionErrors = this.errors.extension || [];
      extensionErrors.push(file);
      this.errors.extension = extensionErrors;
    } else if (this.maxFiles && this.selectedFiles.length >= this.maxFiles) {
      const maxFilesErrors = this.errors.maxFiles || [];
      maxFilesErrors.push(file);
      this.errors.maxFiles = maxFilesErrors;
    }
  }
}
