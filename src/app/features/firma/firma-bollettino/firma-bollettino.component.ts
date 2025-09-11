import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { FirmaBollettinoConfig } from './types/firma-bollettino-config';

@Component({
  selector: 'app-firma-bollettino',
  imports: [CommonModule, FormsModule],
  templateUrl: './firma-bollettino.component.html',
  styleUrl: './firma-bollettino.component.scss',
})
export class FirmaBollettinoComponent {
  readonly config: DynamicDialogConfig<FirmaBollettinoConfig> = inject(DynamicDialogConfig);
  readonly dialogRef: DynamicDialogRef = inject(DynamicDialogRef);

  alias?: string;
  pin?: string;

  get data(): FirmaBollettinoConfig | undefined {
    return this.config.data;
  }

  conferma() {
    if (this.config.data) {
      this.config.data.onConfirm(this.alias!, this.pin!);
    }
  }
}
