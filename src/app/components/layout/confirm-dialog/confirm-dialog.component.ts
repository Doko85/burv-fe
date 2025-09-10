import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { ConfirmDialogConfig } from './types/confirm-dialog-config.type';

@Component({
  selector: 'app-confirm-dialog',
  imports: [ButtonModule, CheckboxModule, FormsModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent implements OnInit {
  readonly config: DynamicDialogConfig<ConfirmDialogConfig> = inject(DynamicDialogConfig);
  readonly ref: DynamicDialogRef = inject(DynamicDialogRef);

  get data(): ConfirmDialogConfig | undefined {
    return this.config.data;
  }

  selected = false;

  ngOnInit(): void {
    if (this.data?.selectable) {
      this.selected = this.data.selectionInitialValue ?? false;
    }
  }
  accept() {
    if (this.data?.confirm) {
      this.data.confirm(this.data?.selectable ? this.selected : undefined);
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
