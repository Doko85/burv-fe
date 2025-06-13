import { Component, inject } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { ConfirmDialogConfig } from './types/confirm-dialog-config.type';

@Component({
  selector: 'app-confirm-dialog',
  imports: [ButtonModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent {
  readonly config: DynamicDialogConfig<ConfirmDialogConfig> = inject(DynamicDialogConfig);
  readonly ref: DynamicDialogRef = inject(DynamicDialogRef);

  get data(): ConfirmDialogConfig | undefined {
    return this.config.data;
  }

  accept() {
    if (this.data?.confirm) {
      this.data.confirm();
    }

    this.ref.close(true);
  }

  reject() {
    if (this.data?.reject) {
      this.data.reject();
    }

    this.ref.close(false);
  }
}
