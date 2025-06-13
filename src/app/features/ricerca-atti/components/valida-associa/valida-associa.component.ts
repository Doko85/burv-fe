import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { SelectListItem } from '@models/types/select-list-item.type';
import { CustomDatePipe } from '@providers/pipes/custom-date.pipe';

import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

import { ValidaAttoConfig } from './types/valida-atto-config.type';

@Component({
  selector: 'app-valida-associa',
  imports: [CustomDatePipe, CommonModule, FormsModule],
  templateUrl: './valida-associa.component.html',
  styleUrl: './valida-associa.component.scss',
})
export class ValidaAssociaComponent implements OnInit {
  readonly config: DynamicDialogConfig<ValidaAttoConfig> = inject(DynamicDialogConfig);
  readonly dialogRef: DynamicDialogRef = inject(DynamicDialogRef);

  get data(): ValidaAttoConfig | undefined {
    return this.config.data;
  }

  bollettinoSelezionato?: number;
  atto: AttoResponse | undefined;

  bollettiniList: SelectListItem<number>[] = [
    { value: 1, text: 'Bollettino Ufficiale N. 31 del 04/03/2025' },
    { value: 2, text: 'Bollettino Ufficiale N. 41 del 01/04/2025' },
    { value: 3, text: 'Bollettino Ufficiale N. 43 del 04/04/2025' },
    { value: 4, text: 'Bollettino Ufficiale N. 45 del 08/04/2025' },
  ];

  ngOnInit(): void {
    if (this.config.data && this.config.data.atti) {
      this.atto = this.config.data.atti[0];
    }
  }

  conferma() {
    if (this.config.data) {
      this.config.data.onConfirm(this.bollettinoSelezionato);
    }
  }
}
