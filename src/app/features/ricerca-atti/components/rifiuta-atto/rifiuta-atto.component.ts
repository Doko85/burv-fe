import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { RifiutaAtto } from '@features/ricerca-atti/models/rifiuta-atto-request';

import { Component, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-rifiuta-atto',
  imports: [ReactiveFormsModule],
  templateUrl: './rifiuta-atto.component.html',
  styleUrl: './rifiuta-atto.component.scss',
})
export class RifiutaAttoComponent {
  atto = input.required<AttoResponse>();
  rifiutaAtto = output<RifiutaAtto>();
  closeSection = output();

  form: FormGroup;

  constructor() {
    this.form = new FormGroup({
      rifiutaAtto_recapito: new FormControl(null, Validators.required),
      rifiutaAtto_testoMail: new FormControl(null, Validators.required),
    });
  }

  confermaRifiuto() {
    this.rifiutaAtto.emit({
      codiceInterno: this.atto().codiceInterno,
      recapito: this.form.get('rifiutaAtto_recapito')?.value,
      testoMail: this.form.get('rifiutaAtto_testoMail')?.value,
    });
  }
}
