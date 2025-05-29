import { TarifarrioAttoType } from '@features/gestione-atto/models/tariffario-atto.type';

import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-calcola-importi',
  imports: [CommonModule],
  templateUrl: './calcola-importi.component.html',
  styleUrl: './calcola-importi.component.scss',
})
export class CalcolaImportiComponent {
  tariffario = input<TarifarrioAttoType>();
  calcolaTariffa = output();

  ricalcola() {
    this.tariffario()!.importo = 25;
  }
}
