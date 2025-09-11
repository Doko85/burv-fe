import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { PreviewBollettinoConfig } from './types/preview-bollettino-config.type';
import { PreviewBollettinoFormat } from './types/preview-bollettino-format.type';

@Component({
  selector: 'app-preview-bollettino-modal',
  imports: [FormsModule],
  templateUrl: './preview-bollettino-modal.component.html',
  styleUrl: './preview-bollettino-modal.component.scss',
})
export class PreviewBollettinoModalComponent {
  readonly config: DynamicDialogConfig<PreviewBollettinoConfig> = inject(DynamicDialogConfig);
  readonly dialogRef: DynamicDialogRef = inject(DynamicDialogRef);

  formats: PreviewBollettinoFormat[] = ['PDF', 'HTML', 'DOCX'];
  selectedFormat: PreviewBollettinoFormat | null = null;

  get data(): PreviewBollettinoConfig | undefined {
    return this.config.data;
  }

  setSelectedFormat(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedFormat = value as PreviewBollettinoFormat;
  }

  confirm() {
    if (this.data) {
      this.data.confirm(this.selectedFormat);
    }
  }
}
