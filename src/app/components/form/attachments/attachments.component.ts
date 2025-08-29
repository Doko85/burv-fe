import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';

import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input, OnChanges, OnInit, output, SimpleChanges, ViewEncapsulation } from '@angular/core';

import { AlertType } from './models/alert.type';
import { FileItem } from './models/file';
import { FileSizePipe } from './pipes/file-size.pipe';

@Component({
  selector: 'app-attachments',
  imports: [FileSizePipe, NgTemplateOutlet, DragDropModule],
  templateUrl: './attachments.component.html',
  styleUrl: './attachments.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AttachmentsComponent implements OnInit, OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['fileItems']) {
      this.fileItemsInternal = structuredClone(this.fileItems());
    }
  }
  ngOnInit(): void {
    if (this.fileItems()) {
      this.fileItemsInternal = structuredClone(this.fileItems());
    }
    if (this.fileItemsInternal && this.fileItemsInternal.length > 0) {
      this.sortByPosition();
    } else {
      this.fileItemsInternal = [];
    }
  }
  readonly #store = inject(Store);
  fileItems = input<FileItem[]>([]);
  id_act = input<number>();
  fileItemsInternal: FileItem[] = [];
  fieldName = input.required<string, string>({ transform: (value: string) => `file_upload_${value}` });
  maxFileSize = input.required<number>();
  filesChanged = output<FileItem[]>();
  maxFiles = input<number | undefined>();
  accept = input<string>('application/pdf');
  multiple = input<boolean>(true);

  fileRemoved = output<FileItem>();

  errors: Partial<Record<AlertType, FileItem[]>> = {};

  onSelectedFiles(event: Event): void {
    const { files } = event.target as HTMLInputElement;
    if (files) {
      Array.from(files).forEach((file) => {
        const item = { file, nomeFile: file.name, nomeFileOriginale: file.name, ordinamento: 0, dimensione: file.size };
        if (this.fileHasError(file)) {
          this.handleError(item);
        } else {
          this.fileItemsInternal.push(item);
        }
      });

      this.sortByDefault();
    }
  }

  sortByPosition(): void {
    this.fileItemsInternal = this.fileItemsInternal.toSorted((a, b) => a.ordinamento - b.ordinamento);
    this.updatePositions();
    // this.fileItemsInternal.sort((a, b) => a.ordinamento - b.ordinamento);
  }

  sortByDefault(): void {
    this.fileItemsInternal = this.fileItemsInternal.toSorted((a, b) =>
      a.nomeFile!.localeCompare(b.nomeFile!, undefined, { numeric: true, sensitivity: 'base' }),
    );
    this.updatePositions();
  }

  updatePositions(): void {
    // this.fileItemsInternal.forEach((f, i) => (f.ordinamento = i));
    this.fileItemsInternal = this.fileItemsInternal.map((el, i) => ({ ...el, ordinamento: i }));
    this.filesChanged.emit(this.fileItemsInternal);
  }

  onRemoveFile(index: number): void {
    // this.fileItemsInternal.splice(index, 1);
    this.fileItemsInternal = this.fileItemsInternal.toSpliced(index, 1);
    this.updatePositions();
  }

  moveUp(index: number): void {
    if (index <= 0) return;
    [this.fileItemsInternal[index - 1], this.fileItemsInternal[index]] = [this.fileItemsInternal[index], this.fileItemsInternal[index - 1]];
    this.updatePositions();
  }

  moveDown(index: number): void {
    if (index >= this.fileItemsInternal.length - 1) return;
    [this.fileItemsInternal[index + 1], this.fileItemsInternal[index]] = [this.fileItemsInternal[index], this.fileItemsInternal[index + 1]];
    this.updatePositions();
  }

  onDrop(event: CdkDragDrop<FileItem[]>) {
    moveItemInArray(this.fileItemsInternal, event.previousIndex, event.currentIndex);
    this.updatePositions();
  }

  onRemoveError(index: number, type: AlertType): void {
    const errors = this.errors[type];
    errors?.splice(index, 1);
  }

  downloadFile(file: FileItem): void {
    if (file.idAllegato) {
      this.#store.dispatch(AttoActions.downloadAnnesso({ id_act: this.id_act()!, id_attachment: file.idAllegato }));
    } else if (file.file) {
      const url = URL.createObjectURL(file.file);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.nomeFile!;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  private fileHasError(file: File): boolean {
    const max = this.maxFiles();
    return file.size > this.maxFileSize() || !this.accept().includes(file.type) || (!!max && this.fileItemsInternal.length >= max);
  }

  private handleError(file: FileItem): void {
    const max = this.maxFiles();
    if (file.file && file.dimensione! > this.maxFileSize()) {
      const sizeErrors = this.errors.size || [];
      sizeErrors.push(file);
      this.errors.size = sizeErrors;
    } else if (file.file && !this.accept().includes(file.file.type)) {
      const extensionErrors = this.errors.extension || [];
      extensionErrors.push(file);
      this.errors.extension = extensionErrors;
    } else if (max && this.fileItemsInternal.length >= max) {
      const maxFilesErrors = this.errors.maxFiles || [];
      maxFilesErrors.push(file);
      this.errors.maxFiles = maxFilesErrors;
    }
  }
}
