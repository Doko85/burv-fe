import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';

import { Component, inject } from '@angular/core';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { SendActModalData } from './types/send-act-data.type';

@Component({
  selector: 'app-send-act-modal',
  imports: [CustomDatePipe],
  templateUrl: './send-act-modal.component.html',
  styleUrl: './send-act-modal.component.scss',
})
export class SendActModalComponent {
  readonly config: DynamicDialogConfig<SendActModalData> = inject(DynamicDialogConfig);
  readonly ref: DynamicDialogRef = inject(DynamicDialogRef);

  get data(): SendActModalData | undefined {
    return this.config.data;
  }

  accept() {
    if (this.data?.confirm) {
      this.data.confirm();
    }

    this.ref.close(true);
  }

  discard() {
    this.ref.close();
  }
}
